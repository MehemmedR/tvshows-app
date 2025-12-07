let page = 0;
const limit = 20;
let allData = [];
let filteredData = [];

const listEl = document.getElementById("showList");
const loadMoreBtn = document.getElementById("loadMoreBtn");
const searchInput = document.getElementById("searchInput");
const genreFilter = document.getElementById("genreFilter");

function createCard(item){
  const div = document.createElement("div");
  div.className = "show-card";
  div.onclick = ()=> location.href = "detail.html?id=" + item.id;
  const img = document.createElement("img");
  img.className = "thumb";
  img.src = item.image ? item.image.medium : "assets/img/placeholder.png";
  img.alt = item.name;
  const body = document.createElement("div");
  body.className = "card-body";
  const h = document.createElement("h3");
  h.textContent = item.name;
  const p = document.createElement("p");
  p.textContent = item.genres.length ? item.genres.join(", ") : "Unknown";
  body.appendChild(h);
  body.appendChild(p);
  div.appendChild(img);
  div.appendChild(body);
  return div;
}

function renderShows(){
  const slice = filteredData.slice(0, (page + 1) * limit);
  listEl.innerHTML = "";
  if(!slice.length){
    listEl.innerHTML = '<div class="empty">Nəticə tapılmadı</div>';
    loadMoreBtn.style.display = "none";
    return;
  }
  slice.forEach(item => listEl.appendChild(createCard(item)));
  loadMoreBtn.style.display = slice.length < filteredData.length ? "inline-block" : "none";
}

function fillGenres(data){
  const set = new Set();
  data.forEach(s => s.genres.forEach(g => set.add(g)));
  Array.from(set).sort().forEach(g=>{
    const o = document.createElement("option");
    o.value = g;
    o.textContent = g;
    genreFilter.appendChild(o);
  });
}

function filterData(){
  const q = searchInput.value.trim().toLowerCase();
  const genre = genreFilter.value;
  filteredData = allData.filter(x=>{
    const matchesQ = x.name.toLowerCase().includes(q) || (x.summary && x.summary.toLowerCase().includes(q));
    const matchesGenre = genre ? x.genres.includes(genre) : true;
    return matchesQ && matchesGenre;
  });
  page = 0;
  renderShows();
}

function fetchAll(){
  fetch("https://api.tvmaze.com/shows")
    .then(r=>r.json())
    .then(data=>{
      allData = data;
      filteredData = data;
      fillGenres(data);
      renderShows();
    })
    .catch(()=>{ listEl.innerHTML = '<div class="empty">Xəta baş verdi</div>'; loadMoreBtn.style.display="none"; });
}

loadMoreBtn.addEventListener("click", ()=>{
  page++;
  renderShows();
});

searchInput.addEventListener("input", ()=>{
  debounceFilter();
});

genreFilter.addEventListener("change", filterData);

let debounceTimer = null;
function debounceFilter(){
  clearTimeout(debounceTimer);
  debounceTimer = setTimeout(filterData, 300);
}

fetchAll();

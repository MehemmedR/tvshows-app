const params = new URLSearchParams(location.search);
const id = params.get("id");
const container = document.getElementById("detailContainer");

function renderDetail(d){
  container.innerHTML = `
    <h1>${d.name}</h1>
    <img src="${d.image ? d.image.original : 'assets/img/placeholder.png'}" alt="${d.name}">
    <div class="meta">
      <div><strong>Genre:</strong> ${d.genres.join(", ") || "N/A"}</div>
      <div><strong>Language:</strong> ${d.language || "N/A"}</div>
      <div><strong>Premiered:</strong> ${d.premiered || "N/A"}</div>
      <div><strong>Rating:</strong> ${d.rating && d.rating.average ? d.rating.average : "N/A"}</div>
    </div>
    <div class="summary">${d.summary || ""}</div>
  `;
}

function loadDetail(){
  axios.get("https://api.tvmaze.com/shows/" + id)
    .then(res => renderDetail(res.data))
    .catch(()=> container.innerHTML = '<div class="empty">Detallar tapılmadı</div>');
}

if(id) loadDetail();
else container.innerHTML = '<div class="empty">Yanlış ID</div>';

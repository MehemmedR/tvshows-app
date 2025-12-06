let page = 0;
let limit = 20;
let allData = [];
let filteredData = [];

function fetchShows() {
    fetch("https://api.tvmaze.com/shows")
        .then(res => res.json())
        .then(data => {
            allData = data;
            filteredData = data;
            renderShows();
        });
}

function renderShows() {
    const list = document.getElementById("showList");
    const slice = filteredData.slice(0, (page + 1) * limit);

    list.innerHTML = "";
    slice.forEach(item => {
        const div = document.createElement("div");
        div.className = "show-card";
        div.onclick = () => {
            window.location.href = "detail.html?id=" + item.id;
        };
        div.innerHTML = `
            <img src="${item.image ? item.image.medium : ''}">
            <h3>${item.name}</h3>
        `;
        list.appendChild(div);
    });
}

document.getElementById("loadMoreBtn").onclick = () => {
    page++;
    renderShows();
};

document.getElementById("searchInput").oninput = e => {
    const val = e.target.value.toLowerCase();
    filteredData = allData.filter(x => x.name.toLowerCase().includes(val));
    page = 0;
    renderShows();
};

fetchShows();

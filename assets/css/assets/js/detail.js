const params = new URLSearchParams(window.location.search);
const id = params.get("id");

axios.get("https://api.tvmaze.com/shows/" + id)
    .then(res => {
        const d = res.data;
        document.getElementById("detailContainer").innerHTML = `
            <h1>${d.name}</h1>
            <img src="${d.image ? d.image.original : ''}">
            <div>${d.summary || ''}</div>
        `;
    });

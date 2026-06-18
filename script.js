async function searchMovie() {

    const movie =
    document.getElementById("movieInput").value;

    const loading =
    document.getElementById("loading");

    const result =
    document.getElementById("result");

    loading.innerHTML = "Loading...";
    result.innerHTML = "";

    try {

        const response = await fetch(
            `https://api.tvmaze.com/search/shows?q=${movie}`
        );

        const data = await response.json();

        loading.innerHTML = "";

        if(data.length === 0){

            result.innerHTML =
            "<h3>No Results Found</h3>";

            return;
        }

        data.forEach(item => {

            result.innerHTML += `
            <div class="card">
                <img src="${item.show.image ?
                item.show.image.medium :
                'https://via.placeholder.com/200'}">

                <h3>${item.show.name}</h3>

                <p>Language:
                ${item.show.language}</p>

                <p>Rating:
                ${item.show.rating.average || 'N/A'}</p>
            </div>
            `;

        });

    }
    catch(error){

        loading.innerHTML = "";

        result.innerHTML =
        "<h3>Error Loading Data</h3>";

    }
}
fetch("../data/sermon.json")
.then(response => response.json())
.then(data => {

    const videoList = document.getElementById("video-list");

    data.forEach(video => {

        videoList.innerHTML += `
            <div class="card">

                <h2>${video.title}</h2>

                <iframe
                    width="100%"
                    height="400"
                    src="https://www.youtube.com/embed/${video.youtube}"
                    frameborder="0"
                    allowfullscreen>
                </iframe>

            </div>
        `;

    });

});
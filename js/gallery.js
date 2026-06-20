fetch("../data/gallery.json")
.then(response => response.json())
.then(data => {

    const galleryList = document.getElementById("gallery-list");

    data.forEach(photo => {

        galleryList.innerHTML += `
            <img src="${photo.image}">
        `;

    });

});
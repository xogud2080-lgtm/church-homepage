fetch("../data/event.json")
.then(response => response.json())
.then(data => {

    const eventList = document.getElementById("event-list");

    data.forEach(event => {

        eventList.innerHTML += `
        <div class="card">
            <h3>${event.title}</h3>
            <p>${event.date}</p>
        </div>
        `;

    });

});
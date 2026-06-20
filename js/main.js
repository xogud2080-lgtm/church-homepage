fetch("data/notice.json")
.then(response => response.json())
.then(data => {

    const noticeList = document.getElementById("notice-list");

    data.forEach(notice => {

        noticeList.innerHTML += `
            <p>
                📢 ${notice.title}
                <br>
                <small>${notice.date}</small>
            </p>
        `;

    });

});
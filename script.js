async function loadProperties() {

    const res = await fetch(
        "http://localhost:5000/properties"
    );

    const data = await res.json();

    const list = document.getElementById("property-list");

    if (!list) return;

    list.innerHTML = "";

    data.forEach(property => {

        list.innerHTML += `

        <div class="card"
        onclick="openProperty('${property.title}')">

            <img src="${property.image}" alt="${property.title}">

            <div class="card-content">

                <h3>${property.title}</h3>

                <p>${property.location}</p>

                <p class="price">${property.price}</p>

            </div>

        </div>

        `;

    });

}

function openProperty(title) {

    localStorage.setItem(
        "selectedProperty",
        title
    );

    window.location.href =
    "property-details.html";

}

loadProperties();
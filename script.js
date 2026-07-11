fetch("https://pokeapi.co/api/v2/pokemon/44/")
.then(res => res.json())
.then(data =>{
    console.log(data);
    // document.body.innerHTML = data.name;
    // document.body.innerHTML=`
    //     <p>ID: ${data.id}</p>
    //     <p>Height: ${data.height}</p>
    //     <p>Weight: ${data.weight}</p>
    //     <img src="${data.sprites.front_shiny_female}">
    // `;
    document.getElementById("name").textContent=data.name;
    document.getElementById("height").textContent=data.height;
    document.getElementById("image").src=data.sprites.front_female;
});

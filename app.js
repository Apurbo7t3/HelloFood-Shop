let displayFood=()=>{
    let string="";
    string=document.getElementsByClassName('search-box')[0].value;
    if(string){
        fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${string}`)
        .then(res=>res.json())
        .then(data=>{
            let container=document.getElementsByClassName('food-container')[0];
            container.innerHTML="";
            let container2=document.getElementsByClassName('details-container')[0];
            container2.innerHTML="";
            data.meals.forEach((element) => {
                let div=document.createElement('div');
                div.classList.add('food-card');
                div.innerHTML=`
                <a onclick="details(${element.idMeal})">
                <img src="${element.strMealThumb}" alt="food image">
                <h6><b>${element.strMeal}</b></h6></a>
                `;
                container.appendChild(div);                  
            });
        });
    }
}
let details=(id)=>{
    fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`)
    .then(res=>res.json())
    .then(data=>{
    let container=document.getElementsByClassName('details-container')[0];
    container.innerHTML="";
    let div=document.createElement('div');
    div.classList.add('details-card');
    div.innerHTML=`
    <img src="${data.meals[0].strMealThumb}">
    <h6><b>${data.meals[0].strMeal}</b></h6>
    <p><b>Ingredients :</b></p>
    <li>${data.meals[0].strIngredient1}</li>
    <li>${data.meals[0].strIngredient2}</li>
    <li>${data.meals[0].strIngredient3}</li>
    <li>${data.meals[0].strIngredient4}</li>
    <li>${data.meals[0].strIngredient5}</li>
    `;
    container.appendChild(div);
    });
}
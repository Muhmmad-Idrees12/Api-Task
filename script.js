let input = document.querySelector('.input');
let loading = document.querySelector('.loading');
let users = document.querySelector('.users');

let allUsers = [];



function showUsers(usersArray){

    users.innerHTML = "";


    usersArray.forEach((e)=>{


        let card = document.createElement("div");
        card.className = "card";


        let name = document.createElement("h2");
        name.textContent = e.name;


        let email = document.createElement("p");
        email.textContent = "Email: " + e.email;


        let phone = document.createElement("p");
        phone.textContent = "Phone: " + e.phone;


        let city = document.createElement("p");
        city.textContent = "City: " + e.address.city;


        let company = document.createElement("p");
        company.textContent = "Company: " + e.company.name;



        card.appendChild(name);
        card.appendChild(email);
        card.appendChild(phone);
        card.appendChild(city);
        card.appendChild(company);


        users.appendChild(card);

    })

}




async function Getuser(){

    try{

        loading.textContent = "Loading...";


        let Api = await fetch(
            "https://jsonplaceholder.typicode.com/users"
        );


        if(!Api.ok){
            throw new Error("API Error");
        }


        let data = await Api.json();


        allUsers = data;


        loading.textContent = "";


        showUsers(allUsers);


    }

    catch(error){

        loading.textContent = "Something went wrong";

    }

}



Getuser();



// Search filter

input.addEventListener("input",()=>{


    let search = input.value.toLowerCase();



    let filteredUsers = allUsers.filter((user)=>{


        return user.name
        .toLowerCase()
        .includes(search);


    });



    showUsers(filteredUsers);


});
//console.log("we are good!")
let Base_URL ="https://jsonplaceholder.typicode.com/users"
//promise
//fetch(Base_URL)
//.then(response => console)

let button = document.getElementById('users')
let users_list = document.getElementById('users-list')
button.addEventListener('click', function(){

     fetch(Base_URL)
    .then(response => response.json())
    .then((data) =>{
        console.log(data)
        displayUsers(data);

    });
});


function displayUsers(users){

    users.forEach(function(user){
        let html = `<div>
       <div>Name : ${user.name}</div>
        <div>Username :${user.user}</div>
        <div>company:${user.company.name}</div>
        <div>Email : ${user.email}</div>
        <div>Phone : ${user.phone}</div>
        </div>`
        users_list.innerHTML += html;
    });
    }

    //sync => await
    button.addEventListener('click', async() => {
        try {
            let res = await fetch(Base_URL)

    //console.log(res)
    if(!res
        }
    })
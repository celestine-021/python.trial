let hobbies=["watching movies","cooking","traveling","boxing","gaming","reading","swimming"];
let hobbies_list=document.getElementById("hobbies-list");
//console.log(hobby)
//console.log(hobbies_list)

hobbies.forEach(function(hobby){
    let html='<li>${hobby}</li>';
    hobbies_list.innerHTML +=html;
//console.log(html)


})
let form=document.getElementById('form')
form.addEventListener('submit',function(event){
   
   
    //event.preventDefault()

    event.preventDefault()
    let form_input =document.getElementById('hobby').value;
    if(form_input ==""){
    }

    //let h ='<li>${form_input}</li>'
    //hobbies_list.append(h)
    hobbies.push(form_input)
    //console.log(hobbies)
})

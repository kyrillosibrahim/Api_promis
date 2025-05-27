let display= document.getElementById("displayoutput")



function GET(e){
    fetch("https://jsonplaceholder.typicode.com/posts?userId="+e)
    .then((response) =>{
        if(response.ok){
           return response.json()
        }})
    
    .then((RQ) =>{
        let cart="";
            for(post of RQ){
             cart +=`
                <div class="contint">
                    <h3 id="koko">${post.title}</h3>
                    <hr>
                    <p>${post.body}</p>
                </div>` ;   
            };
            display.innerHTML = cart
    });

}

// القديم
// let request  = new XMLHttpRequest();                               
// request.open("GET","https://jsonplaceholder.typicode.com/posts?userId="+e)  
// request.responseType="json"                                        
// request.send();                                                    
// request.onload=function(){                                         
//     if (request.status >= 200 && request.status < 300) { 
//         let RQ=request.response;
//         let cart="";
//         for(post of RQ){
//          cart +=`
//             <div class="contint">
//                 <h3 id="koko">${post.title}</h3>
//                 <hr>
//                 <p>${post.body}</p>
//             </div>` ;   
//         };
//         display.innerHTML = cart
//     }else{
//         console.error(request.status);
//     } 
// }


let button= document.getElementById("button")

function GetUseaxios(){
    axios.GET("https://jsonplaceholder.typicode.com/users")
    .then((response)=>{

    })
}
function GETuser(){
    fetch('https://jsonplaceholder.typicode.com/users')
    .then((response) =>{
        if(response.ok){
           return response.json()
        }})
    
    .then((RQ) =>{
        let usercontainer="";
             for(post of RQ){
             usercontainer +=`
             <div id="user" onclick="foundnum(${post.id},this)">${post.username}
                <hr>
                <p>${post.email}</p>
             </div>` ;  
             };
             button.innerHTML = usercontainer
    });
}
// القديم
// let request  = new XMLHttpRequest();                               
// request.open("GET","https://jsonplaceholder.typicode.com/users")  
// request.responseType="json"                                        
//     request.send();                                                    
//     request.onload=function(){                                         
//         if (request.status >= 200 && request.status < 300) { 
//              let RQ=request.response;
//              let usercontainer="";
//              for(post of RQ){
//              usercontainer +=`
//              <div id="user" onclick="foundnum(${post.id},this)">${post.username}
//                 <hr>
//                 <p>${post.email}</p>
//              </div>` ;  
//              };
//              button.innerHTML = usercontainer


//         }else{
//             console.error(request.status);
//         } 
//     }



GETuser()
let hoverbutton=document.getElementsByClassName("active");
function foundnum(e,u){
    GET(e)
    for(e of hoverbutton){
        e.classList.remove("active");

    }
   u.classList.add("active");
}

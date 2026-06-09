const posts = [

{
title:"My First Blog",
content:"Hello World"
},

{
title:"Learning JavaScript",
content:"JavaScript is interesting."
}

];

const container =
document.getElementById("blogContainer");

posts.forEach(post=>{

const div =
document.createElement("div");

div.className="blog";

div.innerHTML=`

<h2>${post.title}</h2>

<p>${post.content}</p>

`;

container.appendChild(div);

});
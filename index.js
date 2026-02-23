let g_parent = document.querySelector('#grandparent')
let parent = document.querySelector('#parent')
let child = document.querySelector('#child')

let medias = document.querySelector('.socialmedia') 

let flag = false;
let count = 0

g_parent.addEventListener('click', ()=>{
    setTimeout(()=>{
        g_parent.style.backgroundColor = 'violet'
        console.log('grand_parent')
    },count*100)
    count+=2
}, flag)

parent.addEventListener('click', ()=>{
    setTimeout(()=>{
        parent.style.backgroundColor = 'red'
        console.log('parent')
    },count*100)
    count+=2
}, flag)

child.addEventListener('click', ()=>{
    setTimeout(()=>{
        child.style.backgroundColor = 'yellow'
        console.log('child')
    },count*100)
    count+=2
}, flag)



// function grandparent_color(){
//     return new Promise((res,rej)=>{
//         setTimeout(()=>{
//             g_parent.style.backgroundColor = 'violet'
//             console.log('grandparent_color')
//             res('done')
//         },1000)
//     })
// }

// function parent_color(){
//     return new Promise((res,rej)=>{
//         setTimeout(()=>{
//             parent.style.backgroundColor = 'red'
//             console.log('parent_color')
//             res('done')
//         },1000)
//     })
// }

// function child_color(){
//     return new Promise((res,rej)=>{
//         setTimeout(()=>{
//             child.style.backgroundColor = 'yellow'
//             console.log('child_color')
//             res('done')
//         },1000)
//     })
// }

// child.addEventListener('click', async function (e) {
//     e.stopPropagation();

//     await child_color();
//     await parent_color();
//     await grandparent_color();

//     // grandparent_color()
//     //     .then(()=>parent_color())
//     //     .then(()=>child_color());
// });



// grandparent_color()
//     .then(()=>{parent_color()})
//     .then(()=>{child_color()})

// g_parent.addEventListener('click', function(){
//     return new Promise((res,rej)=>{
//         setTimeout(()=>{
//         this.style.backgroundColor = 'violet';
//         },2000)
//     })
// });
// parent.addEventListener('click', function(){
//     return new Promise((res,rej)=>{
//         setTimeout(()=>{
//         this.style.backgroundColor = 'red';
//         },2000)
//     })
// });
// child.addEventListener('click', function(){
//     return new Promise((res,rej)=>{
//         setTimeout(()=>{
//         this.style.backgroundColor = 'yellow';
//         },2000)
//     })
// });


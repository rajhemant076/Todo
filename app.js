let inp = document.querySelector('input');
let btn = document.querySelector('#add');
let main = document.querySelector('main');

btn.addEventListener("click", function(){
    let div=document.createElement('div');
    let p=document.createElement('p');
    p.innerText=inp.value;
    let box=document.createElement('input');
    box.setAttribute('type','checkbox');
    let cross=document.createElement('span');
    cross.innerHTML='&#10006';
    cross.className='cross';
    div.append(box);
    div.append(p);
    div.append(cross);
    div.setAttribute('class','text-container');
    main.append(div);
   

    box.addEventListener('change',function(){
        if(box.checked){
            p.innerHTML=`<del>${p.innerText}</del>`;
        }
        else{
            p.innerHTML = p.innerText.replace(/<\/?del>/g, '');
        }
    });
    
    cross.addEventListener('click',function(){
        div.remove();
    });
    inp.value="";

})




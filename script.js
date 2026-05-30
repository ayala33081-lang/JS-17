const el = {
    bourd: document.querySelector(".bourd"),
    divTable:document.querySelector("table"),
    nameInput: document.querySelector('#name'), // תיבת הטקסט של השם
    colorInput: document.querySelector('#colorPicker'), // בחירת הצבע
    title: document.createElement("h1") // יצירת כותרת להצגת השם
};

const config={
    flag:false,
    color:"black",
    count:0
}
const createTitle=()=>{
   document.body.prepend( el.title);
    el.title.innerText = ":הציור של" ;
};
const createBoard =() =>{
let table=document.createElement("table");
table.addEventListener("dblclick",()=>{alert("מספר הכניסות לתאים: "+(config.count+1));
    },{ once: true});
for (let i = 0; i < 20; i++) {
    let tr=document.createElement("tr");
    table.append(tr);
    for (let j = 0; j <20; j++) {
        let  td=document.createElement("td");
        td.addEventListener("mouseover",()=>{console.log("כניסה לתא:", td)}); 
        td.addEventListener("mouseover",()=>{if(config.flag){td.style.backgroundColor=config.color}}); 
        td.addEventListener("mouseout",(ev)=>{console.log("להתראות:", ev.target)}); 
        tr.append(td);
    }
}
el.bourd.append(table);
};
window.addEventListener("load", createBoard);
window.addEventListener("load", createTitle);

el.bourd.addEventListener("click",()=>{config.flag =!config.flag;
    config.count++;
});
const changeColor=()=>{
    el.colorInput.addEventListener("input",(ev)=>{
        config.color=ev.target.value;
})
};
const changeName=()=>{
    el.nameInput.addEventListener('keydown', (ev) => {
    const key = ev.key; 
    const isEnglishOrSpace = /^[a-zA-Z\s]$/.test(key);
    if (!isEnglishOrSpace) {
        ev.preventDefault(); 
    }
    });
    el.nameInput.addEventListener("input",(ev)=>{
    el.title.innerText = `הציור של: ${ev.target.value}`;})
};
changeColor();
changeName();

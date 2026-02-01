let intro = document.getElementById('intro');
let blackDiv = document.getElementById('black-div');
let tab1 = document.getElementById('tab-1');
let tab2 = document.getElementById('tab-2');
let tab3 = document.getElementById('tab-3');
let tab4 = document.getElementById('tab-4');
let cTab1 = document.getElementsByClassName("tab1");
let cTab2 = document.getElementsByClassName("tab2");
let cTab3 = document.getElementsByClassName("tab3");
let cTab4 = document.getElementsByClassName("tab4");
let title = document.getElementById('title');
let tab_1 = () => {
    intro.innerText = "Click on each tab to change content from page.By default It is first tab.";
    blackDiv.innerText = "My Name is Abdul Rehman Rauf.";
    title.innerText = "tab-1";
    for (let i = 0; i < cTab1.length; i++) {
        cTab1[i].classList.remove("active", "bottom-border")
        cTab1[i].classList.add("disable")

    } tab1.classList.remove("disable")
    tab1.classList.add("active", "bottom-border")
}
let tab_2 = () => {
    intro.innerText = "This is Second tab.";
    blackDiv.innerText = "This is abdul rehman rauf";
    title.innerText = "tab-2";
    for (let i = 0; i < cTab2.length; i++) {
        cTab2[i].classList.remove("active", "bottom-border")
        cTab2[i].classList.add("disable")

    } tab2.classList.remove("disable")
    tab2.classList.add("active", "bottom-border")
}
let tab_3 = () => {
    intro.innerText = "This is Third tab.";
    blackDiv.innerText = "This is engineer of this page.";
    title.innerText = "tab-3";
    for (let i = 0; i < cTab3.length; i++) {
        cTab3[i].classList.remove("active", "bottom-border")
        cTab3[i].classList.add("disable")

    } tab3.classList.remove("disable")
    tab3.classList.add("active", "bottom-border")
}
let tab_4 = () => {
    intro.innerText = "This is Fourth tab.";
    blackDiv.innerText = "This is developer of this page.";
    title.innerText = "tab-4";
    for (let i = 0; i < cTab4.length; i++) {
        cTab4[i].classList.remove("active", "bottom-border")
        cTab4[i].classList.add("disable")

    } tab4.classList.remove("disable")
    tab4.classList.add("active", "bottom-border")
}
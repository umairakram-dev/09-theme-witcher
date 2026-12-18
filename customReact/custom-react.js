
function customRender(reactElement, maincontainer) {
/*
    const domElement = document.createElement(reactElement.type);

    domElement.innerHTML = reactElement.children;
              version 1 ya code 
    domElement.setAttribute("href", reactElement.props.href);
    domElement.setAttribute("target", reactElement.props.target);

    maincontainer.appendChild(domElement);
    */
   const domElement=document.createElement(reactElement.type);
   domElement.innerHTML = reactElement.children;
   for (const prop in reactElement.props) {
     if(prop === "children") continue
     domElement.setAttribute(prop,reactElement.props[prop]);
   }
   maincontainer.appendChild(domElement);
}

const reactElement = {
    type: "a",
    props: {           // ya code custom react ha
        href: "https://google.com",
        target: "_blank",
    },
    children: "click me to visit google"
};

const maincontainer = document.querySelector("#root");

customRender(reactElement, maincontainer);

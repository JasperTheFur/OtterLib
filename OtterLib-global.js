/*
Spooky Scary Documentation!
Create() needs to be called like Create('element'). some common elements to create are: div, p and, button
BindBody() needs to be called like BindBody(element) what you put inside the parenthasis MUST be a const... well it doesnt have to be but if you have a non const variable as an element then you might have a bigger problem.
BindHead() literaly just BindBody but for the head of the document
ClassSelector() needs to be called like ClassSelector('element') and is used to well, get a node list of all elements in the class
SetText() needs to be called like SetText('elementId','text') and is otherwise self explanatory
BindElement() needs to be called like BindElement(element,'elementId')
CheckElement() needs to be called like CheckElement('elementId') and simply checks if the element exists and returns true/false
ReadElementId() needs to be called like ReadElementId('elementId')
Doc is simply an alias for document
Make() needs to be called like Make('element','destination'). Make() calls Create() so refer to such peices of documentation in required. Make() can be used to automaticly create and append an element to the document. If no destination is set Make() defaults to body.
*/

const Create = document.createElement.bind(document);
const BindBody = document.body.append.bind(document.body);
const BindHead = document.head.append.bind(document.head);
const ClassSelector = (x) => {
    let query = x;
    if(!x.includes('.')){
        query = '.' + x;
    }
    return document.querySelectorAll(query);
    
}
const SetText = (x,y) => {
        ReadElementId(x).textContent = y;
}
const BindElement = (x,y) => {
    const elementExists = CheckElement(y);
    if(elementExists === true){
        try{
            const element1 = ReadElementId(y);
            element1.append(x);
        }catch(e){
            console.error(e);
        }
    }
}
const CheckElement = (id) => {
    const element1 = ReadElementId(id);
    if(element1){
        return true;
    }else{
        return false;
    }
}
const ReadElementId = (id) => {
    const element = document.getElementById(id);
    if(!element){
        console.error('error, element not found');
        return null;
    }
    return element;
}
const Doc = document;
const Make = (x,y) => {
    const element1 = Create(x);
        if(y === 'b' || y === 'body'){
            BindBody(element1);
        } else if(y === 'h' || y === 'head'){
            BindHead(element1);
        }else if(!y){
            BindBody(element1);
            console.warn('Destination not specified or non existant, defaulting to body');
        }else if(y !== 'b' && y !== 'body' && y !== 'h' && y !== 'head'){
            if(CheckElement(y)){
                BindElement(element1,y);
            }else{
                console.warn('Error! Element Doesnt exist!')
            }
        }
    return element1;
}

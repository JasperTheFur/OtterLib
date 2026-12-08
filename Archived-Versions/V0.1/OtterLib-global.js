//Version: 0.1
console.log('Running OtterLibV0.1');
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

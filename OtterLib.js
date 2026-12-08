/*
Spooky Scary Documentation!
Create() needs to be called like Otter.Create('element'). some common elements to create are: div, p and, button
BindBody() needs to be called like Otter.BindBody(element) what you put inside the parenthasis MUST be a const... well it doesnt have to be but if you have a non const variable as an element then you might have a bigger problem.
BindHead() literaly just BindBody but for the head of the document
ClassSelector() needs to be called like Otter.ClassSelector('element') and is used to well, get a node list of all elements in the class
SetText() needs to be called like Otter.SetText('elementId','text') and is otherwise self explanatory
BindElement() needs to be called like Otter.BindElement(element,'elementId')
CheckElement() needs to be called like Otter.CheckElement('elementId') and simply checks if the element exists and returns true/false
ReadElementId() needs to be called like Otter.ReadElementId('elementId')
Doc is simply an alias for document
Make() needs to be called like Otter.Make('element','destination'). Make() calls Create() so refer to such peices of documentation in required. Make() can be used to automaticly create and append an element to the document. If no destination is set Make() defaults to body.
*/


const Otter = {
    Doc: document,
    Create: (e) => {
        return document.createElement(e);
    },
    BindBody: (e) => {
        document.body.append(e);
    },
    BindHead: (e) => {
        document.head.append(e);
    },
    ClassSelector: (x) => {
        let query = x;
        if(!query.includes('.')){
            query = '.' + x;
        }
        return document.querySelectorAll(query);
    },
    SetText: (x,y) => {
        try{
            return Otter.ReadElementId(x).textContent = y;
        }catch(e){
            console.error(e);
        }
    },
    BindElement: (x,y) => {
        const elementExists = Otter.CheckElement(y);
        if(elementExists === true){
            try{
                const element1 = Otter.ReadElementId(y);
                element1.append(x);
            }catch(e){
                console.error(e);
            }
        }
    },
    CheckElement: (id) => {
        const element1 = Otter.ReadElementId(id);
        if(element1){
            return true;
        }else{
            return false;
        }
    },
    ReadElementId: (id) => {
        const element = document.getElementById(id);
        if(!element){
            console.error('error, element not found');
            return null;
        }
        return element;
    },
    Make: (x,y) => {
        const element1 = Otter.Create(x);
            if(y === 'b' || y === 'body'){
                Otter.BindBody(element1);
            } else if(y === 'h' || y === 'head'){
                Otter.BindHead(element1);
            }else if(!y){
                Otter.BindBody(element1);
                console.warn('Destination not specified or non existant, defaulting to body');
            }else if(y !== 'b' && y !== 'body' && y !== 'h' && y !== 'head'){
                if(Otter.CheckElement(y)){
                    Otter.BindElement(element1,y);
                }else{
                    console.warn('Error! Element Doesnt exist!')
                }
            }
        return element1;
    }
};

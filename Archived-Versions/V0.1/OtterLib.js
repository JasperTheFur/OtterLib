//Version: 0.1
console.log('Running OtterLibV0.1');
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

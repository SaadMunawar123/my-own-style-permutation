
function toGo(n,array,l){

    function forRemain(array , v){

        let remain = [];

        if(v === undefined){

            v = '*';
        }

        for(let i = 0 ; i < array.length ; i++){

            if(array[i] === v){

                remain.push(i);
            }
        }

        return remain;
    }

    let count = 0;
    function forComplete(array){

        for(let i = 0 ; i < array.length ; i++){

            if(array[i] === '*'){

                return false;
            }
        }

        count++

        console.log(count, array);
    }

    let theArray = Array(n).fill('*');

    function toDo(table, remain, choosedPlace , choosedCount , otherPlace){

        if(typeof choosedCount === 'number'){

            table[choosedCount] = array[choosedPlace];

            remain = forRemain(table);
        }

        if(choosedPlace === 'choose'){

            choosedPlace = 0;

            choosedCount = 0;

            table[choosedCount] = array[choosedPlace];

            remain = forRemain(table);
        }
        
        if(otherPlace === undefined){

            otherPlace = 0;
        }

        if(otherPlace < remain.length && otherPlace === 0){

            otherPlace = choosedPlace + 1;
        }else{

            otherPlace++;
        }

        for(let i = 0 ; i < remain.length ; i++){

            if(table[remain[i]] === '*'){

                table[remain[i]] = array[otherPlace];

                forComplete(table);
            }else{

                continue;
            }

            if(otherPlace < remain.length + l){

                let r = forRemain(table);

                toDo(table, r , 'no', 'no' , otherPlace)
            }

            table[remain[i]] = '*';
        }

        if(choosedPlace < remain.length){

            if(choosedCount < remain.length){

                choosedCount++;

                let r = forRemain(table);

                toDo(Array.from(theArray) , r , choosedPlace , choosedCount);
            }
        }
    }

    let r = forRemain(theArray);

    toDo(Array.from(theArray) , r, 'choose');
}

let originalArray = [1,2,3];

let c = 0;

for(let i = 0 ; i < originalArray.length ; i++){

    if(i < 3){

        continue;
    }else{

        c++;
    }
}

toGo(originalArray.length , Array.from(originalArray), c);
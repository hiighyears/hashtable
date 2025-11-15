export class hashMap{
        constructor(){
            const loadfactor = .75;
            const capacity = 16;
        }
        set(key,value){

        }
}

function hash(key) {
  let hashCode = 0;

  const primeNumber = 31;
  for (let i = 0; i < key.length; i++) {
    hashCode = (primeNumber * hashCode + key.charCodeAt(i))%16;
  }

  return hashCode;
} 

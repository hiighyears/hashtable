export class HashMap {
  constructor(capacity = 16, loadFactor = 0.75) {
    this.capacity = capacity;
    this.loadFactor = loadFactor;
    this.buckets = new Array(this.capacity).fill(null); 
    this.sizeCount = 0; 
  }

  hash(key) {
    let hashCode = 0;
    const primeNumber = 31;

    for (let i = 0; i < key.length; i++) {
      hashCode = (primeNumber * hashCode + key.charCodeAt(i)) % this.capacity;
    }
    return hashCode;
  }

  // set(key, value){
  //   let hashCode = this.hash(key);
  //   if (!this.buckets[hashCode]){
  //     this.buckets[hashCode] = []
      
  //   }else{ this.buckets[hashCode].forEach(element => {
  //     if (element.key === key) { known issue of foreach can exit only the callback with a return not thenwhole function
  //       element.value = value;
  //       return;
  //     }});
  //   }
  //   this.sizeCount++;
  //     this.buckets[hashCode].push({key,value});
  //     return;
  // }
    set(key, value) {
      let hashCode = this.hash(key);

      if (!this.buckets[hashCode]) {
        this.buckets[hashCode] = [];
      }

      for (let element of this.buckets[hashCode]) {
        if (element.key === key) {
          element.value = value;
          return; // correctly exits set()
        }
      }

      // Only happens when the key wasn’t found
      this.buckets[hashCode].push({ key, value });
      this.sizeCount++;
      if (this.sizeCount / this.capacity > this.loadFactor) {
      this.resize();}
    }

    get(key){
    let hashCode = this.hash(key);
    if (!this.buckets[hashCode]) return null;
    for (let element of this.buckets[hashCode]){
       if (element.key === key) return element.value;
    }
    return null;
    }

    has(key){
    let hashCode = this.hash(key);
    if (!this.buckets[hashCode]) return false;
    for (let element of this.buckets[hashCode]){
       if (element.key === key) return true;
    }
    return false;
    }

    remove(key){
    let hashCode = this.hash(key);
    let bucket = this.buckets[hashCode];
    if (!bucket) return false;
    for (let i = 0; i < bucket.length ;i++){ 
      if (bucket[i].key === key) {
      bucket.splice(i, 1); // Remove the entry properly
      this.sizeCount--;
      return true;
    }}
    return false;
    }

    length(){
      return this.sizeCount;
    }

    // clear(){
    //   this.buckets = new Array(this.capacity).fill(null); 
    //   this.sizeCount = 0;
    //   return true
    // }

    clear() {
    this.buckets = Array.from({ length: this.capacity }, () => []);
    this.sizeCount = 0;
    return true; 
  }

  keys(){
    let keys = [];
    if(this.sizeCount <= 0) return keys;
      for (let bucket of this.buckets) {
      if (!bucket) continue; 
      for (let element of bucket) {
        keys.push(element.key);
      }
    }
    return keys;}

    values(){
    let values = [];
    if(this.sizeCount <= 0) return values;
      for (let bucket of this.buckets) {
      if (!bucket) continue;  
      for (let element of bucket) {
        values.push(element.value);
      }
    }
    return values;}



    entries(){
    let entries = [];
      if(this.sizeCount <= 0) return entries;
        for (let bucket of this.buckets) {
        if (!bucket) continue;  
        for (let element of bucket) {
          let key = element.key 
          let value = element.value;
          entries.push({key, value});
        }
      }
      return entries;} 

    resize() {
    this.capacity *= 2;
    const oldBuckets = this.buckets;
    this.buckets = Array.from({ length: this.capacity }, () => []);
    this.sizeCount = 0;

    for (let bucket of oldBuckets)
      for (let { key, value } of bucket)
        this.set(key, value);
  }
}


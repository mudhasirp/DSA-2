class StackUsingQueue{
    constructor(){
        this.queue1 = []
        this.queue2 = []
    }

    push(value){
        this.queue1.push(value)
    }

    pop(){
       if(this.isEmpty()) return console.log("no element found");

       while(this.queue1.length > 1){
        this.queue2.push(this.queue1.shift())
       }

       let popped = this.queue1.pop();
       [this.queue1,this.queue2]=[this.queue2,this.queue1];
       return popped;
    }

    display(){
        console.log(this.queue1)
    }


    isEmpty(){
        return this.queue1.length===0
    }
}

const stackUsingQueue = new StackUsingQueue();

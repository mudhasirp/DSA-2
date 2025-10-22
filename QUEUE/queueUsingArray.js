class Queue1{
    constructor(){
        this.queue = [];
    }

    enqueue(value){
        this.queue.unshift(value);
    }

    dequeue(){
        this.queue.pop()
    }

    display(){
        console.log(this.queue)
    }

    peek(){
        console.log(this.queue[0])
    }
}

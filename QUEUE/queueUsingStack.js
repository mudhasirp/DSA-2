class QueueUsingStack{

    constructor(){
        this.stack1 = []
        this.stack2 = []
    }
    enqueue(value){
        this.stack1.push(value);
    }

    dequeue(){
        if(this.stack2.length===0){
            if(this.stack1.length===0){
                return console.log("queue is empty")
            }

            while(this.stack1.length>0){
                this.stack2.push(this.stack1.pop())
            }
        }
        return this.stack2.pop()
    }

    display(){
        let output=[]
        for(let i=this.stack2.length-1;i>=0;i--){
            output.push(this.stack2[i])
        }
        console.log([...this.stack1,...output])
    }
}
class Stack1{
    constructor(){
        this.stack = []
    }

    push(value){
        this.stack.push(value)
    }

    pop(){
        this.stack.pop();
    }

    display(){
        console.log(this.stack);
    }

    peek(){
        console.log(this.stack[this.stack.length-1])
    }
}
import { Node } from "./node.js";

export class LinkedList {
  constructor() {
    this.headNode = null;
    this.length = 0;
  }

  append(value) {
    const newNode = new Node(value);

    if (this.headNode === null) {
      this.headNode = newNode;
    } else {
      let current = this.headNode;

      while (current.nextNode !== null) {
        current = current.nextNode;
      }

      current.nextNode = newNode;
    }

    this.length++;
  }

  prepend(value) {
    const newNode = new Node(value);

    newNode.nextNode = this.headNode;
    this.headNode = newNode;
    this.length++;
  }

  size() {
    return this.length;
  }

  tail() {
    if (this.headNode == null) {
      return undefined;
    } else {
      let current = this.headNode;

      while (current.nextNode !== null) {
        current = current.nextNode;
      }
      return current.value;
    }
  }

  at(index) {
    let current = this.headNode;
    for (let i = 0; i < index; i++) {
      current = current.nextNode;
      if (current == null) {
        return undefined;
      }
    }
    return current.value;
  }

  pop() {
    if (this.headNode == null) {
      return undefined;
    } else {
      let oldHead = this.headNode;
      this.headNode = oldHead.nextNode;

      this.length--;
      return oldHead.value;
    }
  }

  contains(value) {
    let current = this.headNode;

    while (current !== null) {
      if (current.value == value) {
        return true;
      }
      current = current.nextNode;
    }
    return false;
  }

  findIndex(value) {
    let current = this.headNode;
    let index = 0;

    while (current !== null) {
      if (current.value === value) {
        return index;
      }
      current = current.nextNode;
    }
    return -1;
  }

  toString() {
    let current = this.headNode;
    let string = "";

    if (this.headNode === null) return string;

    while (current !== null) {
      string += `( ${current.value} ) -> `;
      current = current.nextNode;
    }
    return string + "null";
  }
}

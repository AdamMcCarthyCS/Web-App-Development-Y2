<script>

  let todoText = $state("");
  // @ts-ignore
  let todoItems = $state([]);
  let doneItems = [];

  function addTodo() {
    const todo = {
      text: todoText,
      date: new Date().toLocaleString("en-IE"),
      id: uuidv4(),
    }
    todoItems.push(todo);
    todoText = "";
  }

  function uuidv4() {
    return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function (c) {
      var r = Math.random() * 16 | 0, v = c == "x" ? r : (r & 0x3 | 0x8);
      return v.toString(16);
    });
  }
  
  function deleteTodo(id) {
    doneItems.push(todoItems.find((todo) => todo.id === id));
    // @ts-ignore
    todoItems = todoItems.filter((todo) => todo.id !== id);
  }



</script>

<!--Header-->

<div class="container">
  <div class="box has-text-centered">
    <div class="title">Simple Todo List</div>
    <div class="subtitle">Fun things to do</div>
  </div>
</div>

<!--Form-->

<div class="section box">
  <div class="field is-horizontal">
    <div class="field-label is-normal">
      <label for="todo" class="label">What should I do</label>
    </div>
    <div class="field-body">
      <div class="field">
        <p class="control">
          <input 
            bind:value={todoText}
            type="text" 
            class="input" 
            id="todo" 
            placeholder="type something...">
        </p>
      </div>
      <button onclick={() => addTodo()} class="button">Add todo</button>
    </div>
  </div>
</div>

<!-- Table of todos -->

 <div class="section box">
 <div class="title is-6">Things to do</div>
  <table class="table is-fullwidth">
    <thead>
      <tr>
        <th>Task</th>
        <th>Date</th>
      </tr>
    </thead>
    <tbody>
      {#each todoItems as todo}
        <tr>
          <td>{todo.text}</td>
          <td>{todo.date}</td>
          <td><button onclick={() => deleteTodo(todo.id)} class="button">delete</button></td>
        </tr>
      {/each}
    </tbody>
  </table>
 </div>

 <!-- Things done table -->
<div class="section box">
  <div class="title is-6">Things done</div>
  <table id="done-table" class="table is-fullwidth">
    <thead>
      <tr>
        <th>Task</th>
        <th>Date</th>
      </tr>
    </thead>
    <tbody>
      {#each doneItems as todo}
        <tr>
          <td>{todo.text}</td>
          <td>{todo.date}</td>
          <td><button onclick={() => deleteTodo(todo.id)} class="button">delete</button></td>
        </tr>
      {/each}
    </tbody>
  </table>
 </div>


        let todos = [];
        let todoId = 1;

        function addTodo() {
            const input = document.getElementById('todoInput');
            const text = input.value.trim();
            
            if (text === '') {
                input.style.borderColor = '#dc3545';
                input.placeholder = 'Please enter a task!';
                setTimeout(() => {
                    input.style.borderColor = '#e1e5e9';
                    input.placeholder = 'Add a new task...';
                }, 2000);
                return;
            }
            
            const todo = {
                id: todoId++,
                text: text,
                completed: false
            };
            
            todos.push(todo);
            input.value = '';
            renderTodos();
            updateStats();
        }

        function toggleTodo(id) {
            const todo = todos.find(t => t.id === id);
            if (todo) {
                todo.completed = !todo.completed;
                renderTodos();
                updateStats();
            }
        }

        function deleteTodo(id) {
            const todoElement = document.querySelector(`[data-id="${id}"]`);
            todoElement.style.animation = 'slideOut 0.3s ease';
            
            setTimeout(() => {
                todos = todos.filter(t => t.id !== id);
                renderTodos();
                updateStats();
            }, 300);
        }

        function renderTodos() {
            const todoList = document.getElementById('todoList');
            
            if (todos.length === 0) {
                todoList.innerHTML = `
                    <div class="empty-state">
                        No tasks yet. Add one above to get started!
                    </div>
                `;
                return;
            }
            
            todoList.innerHTML = todos.map(todo => `
                <div class="todo-item ${todo.completed ? 'completed' : ''}" data-id="${todo.id}">
                    <input type="checkbox" class="todo-checkbox" 
                           ${todo.completed ? 'checked' : ''} 
                           onchange="toggleTodo(${todo.id})">
                    <span class="todo-text">${todo.text}</span>
                    <button class="delete-btn" onclick="deleteTodo(${todo.id})">Delete</button>
                </div>
            `).join('');
        }

        function updateStats() {
            const total = todos.length;
            const completed = todos.filter(t => t.completed).length;
            const pending = total - completed;
            
            document.getElementById('totalTasks').textContent = `Total: ${total}`;
            document.getElementById('completedTasks').textContent = `Completed: ${completed}`;
            document.getElementById('pendingTasks').textContent = `Pending: ${pending}`;
        }

        // Add todo on Enter key press
        document.getElementById('todoInput').addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                addTodo();
            }
        });

        // Add slide out animation
        const style = document.createElement('style');
        style.textContent = `
            @keyframes slideOut {
                from {
                    opacity: 1;
                    transform: translateX(0);
                }
                to {
                    opacity: 0;
                    transform: translateX(100px);
                }
            }
        `;
        document.head.appendChild(style);

        // Initialize stats
        updateStats();
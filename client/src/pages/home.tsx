import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Check, Trash2, Circle, CheckCircle2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface Todo {
  id: string;
  text: string;
  completed: boolean;
  createdAt: Date;
}

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([
    { id: "1", text: "Design the landing page", completed: true, createdAt: new Date() },
    { id: "2", text: "Build the component library", completed: false, createdAt: new Date() },
    { id: "3", text: "Write documentation", completed: false, createdAt: new Date() },
  ]);
  const [newTodo, setNewTodo] = useState("");
  const [filter, setFilter] = useState<"all" | "active" | "completed">("all");

  const addTodo = () => {
    if (newTodo.trim()) {
      setTodos([
        ...todos,
        {
          id: Date.now().toString(),
          text: newTodo.trim(),
          completed: false,
          createdAt: new Date(),
        },
      ]);
      setNewTodo("");
    }
  };

  const toggleTodo = (id: string) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id: string) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const clearCompleted = () => {
    setTodos(todos.filter((todo) => !todo.completed));
  };

  const filteredTodos = todos.filter((todo) => {
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;
    return true;
  });

  const activeTodosCount = todos.filter((todo) => !todo.completed).length;
  const completedTodosCount = todos.filter((todo) => todo.completed).length;

  return (
    <div className="min-h-screen bg-background py-8 px-4 sm:py-16">
      <div className="max-w-xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-foreground tracking-tight mb-2">
            TaskFlow
          </h1>
          <p className="text-muted-foreground text-lg">
            Simple task management for focused work
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="bg-card rounded-2xl shadow-lg border border-card-border overflow-hidden"
        >
          <div className="p-4 sm:p-6 border-b border-border">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                addTodo();
              }}
              className="flex gap-3"
            >
              <Input
                data-testid="input-new-todo"
                type="text"
                placeholder="What needs to be done?"
                value={newTodo}
                onChange={(e) => setNewTodo(e.target.value)}
                className="flex-1 h-12 text-base bg-muted/50 border-input placeholder:text-muted-foreground/60"
              />
              <Button
                data-testid="button-add-todo"
                type="submit"
                size="lg"
                className="h-12 px-5 bg-primary hover:bg-primary/90 text-primary-foreground shadow-sm"
              >
                <Plus className="w-5 h-5 mr-1" />
                Add
              </Button>
            </form>
          </div>

          <div className="divide-y divide-border">
            <AnimatePresence mode="popLayout">
              {filteredTodos.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="py-16 text-center"
                >
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-muted flex items-center justify-center">
                    <Check className="w-8 h-8 text-muted-foreground/50" />
                  </div>
                  <p className="text-muted-foreground">
                    {filter === "all"
                      ? "No tasks yet. Add one above!"
                      : filter === "active"
                      ? "No active tasks"
                      : "No completed tasks"}
                  </p>
                </motion.div>
              ) : (
                filteredTodos.map((todo, index) => (
                  <motion.div
                    key={todo.id}
                    data-testid={`item-todo-${todo.id}`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -100 }}
                    transition={{ duration: 0.2, delay: index * 0.03 }}
                    className="group flex items-center gap-4 p-4 sm:px-6 hover:bg-muted/30 transition-colors"
                  >
                    <button
                      data-testid={`button-toggle-${todo.id}`}
                      onClick={() => toggleTodo(todo.id)}
                      className="flex-shrink-0 transition-transform hover:scale-110"
                    >
                      {todo.completed ? (
                        <CheckCircle2 className="w-6 h-6 text-primary" />
                      ) : (
                        <Circle className="w-6 h-6 text-muted-foreground/40 hover:text-primary/60" />
                      )}
                    </button>
                    <span
                      data-testid={`text-todo-${todo.id}`}
                      className={`flex-1 text-base transition-all ${
                        todo.completed
                          ? "line-through text-muted-foreground"
                          : "text-foreground"
                      }`}
                    >
                      {todo.text}
                    </span>
                    <button
                      data-testid={`button-delete-${todo.id}`}
                      onClick={() => deleteTodo(todo.id)}
                      className="flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity p-2 rounded-lg hover:bg-destructive/10 text-muted-foreground hover:text-destructive"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </motion.div>
                ))
              )}
            </AnimatePresence>
          </div>

          <div className="p-4 sm:px-6 bg-muted/30 border-t border-border flex flex-wrap items-center justify-between gap-3">
            <span className="text-sm text-muted-foreground" data-testid="text-items-left">
              {activeTodosCount} item{activeTodosCount !== 1 ? "s" : ""} left
            </span>

            <div className="flex gap-1">
              {(["all", "active", "completed"] as const).map((f) => (
                <button
                  key={f}
                  data-testid={`button-filter-${f}`}
                  onClick={() => setFilter(f)}
                  className={`px-3 py-1.5 text-sm rounded-lg transition-colors capitalize ${
                    filter === f
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>

            {completedTodosCount > 0 && (
              <button
                data-testid="button-clear-completed"
                onClick={clearCompleted}
                className="text-sm text-muted-foreground hover:text-destructive transition-colors"
              >
                Clear completed
              </button>
            )}
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-center text-sm text-muted-foreground mt-8"
        >
          Double-click to edit a task • Built with React
        </motion.p>
      </div>
    </div>
  );
}
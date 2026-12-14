import { TASKS } from '../data/tasks';
import TaskCard from './TaskCard';

export default function TaskShowcase() {
  return (
    <section id="tasks" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Interactive Demonstrations</span>
          <h2 className="section-title">
            Six Core <span className="gradient-text">Frontend Tasks</span>
          </h2>
          <p className="section-subtitle">
            Each card opens a dedicated interactive demonstration powered by real HTML5, CSS3,
            and vanilla JavaScript alongside inspectable source code.
          </p>
        </div>

        <div className="tasks-grid">
          {TASKS.map((task) => (
            <TaskCard key={task.id} task={task} />
          ))}
        </div>
      </div>
    </section>
  );
}

import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

function getDifficultyClass(difficulty) {
  const level = difficulty.toLowerCase();
  if (level === 'beginner') return 'difficulty-badge difficulty-beginner';
  if (level === 'advanced') return 'difficulty-badge difficulty-advanced';
  return 'difficulty-badge difficulty-intermediate';
}

export default function TaskCard({ task }) {
  return (
    <article className="glass-card task-card">
      <div>
        <div className="task-card-top">
          <span className="task-number">TASK {task.number}</span>
          <span className={getDifficultyClass(task.difficulty)}>{task.difficulty}</span>
        </div>

        <h3 className="task-title">{task.title}</h3>
        <p className="task-desc">{task.description}</p>

        <div className="task-tech-list">
          {task.technologies.map((tech) => (
            <span key={tech} className="task-tech-tag">
              {tech}
            </span>
          ))}
        </div>
      </div>

      <div className="task-card-footer">
        <Link to={`/task/${task.id}`} className="btn btn-primary btn-sm">
          View Task
          <ArrowRight size={16} />
        </Link>
      </div>
    </article>
  );
}

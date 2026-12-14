import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Code2,
  ExternalLink,
  Eye,
  Monitor,
  Smartphone,
  Tablet,
} from 'lucide-react';
import { TASKS } from '../data/tasks';

const VIEWPORTS = [
  { id: 'desktop', label: 'Desktop', width: '100%', icon: Monitor },
  { id: 'tablet', label: 'Tablet (768px)', width: '768px', icon: Tablet },
  { id: 'mobile', label: 'Mobile (375px)', width: '375px', icon: Smartphone },
];

export default function TaskWorkspace({ taskId }) {
  const task = TASKS.find((t) => t.id === taskId);
  const [activeTab, setActiveTab] = useState('preview');
  const [viewport, setViewport] = useState('desktop');
  const [selectedFileIndex, setSelectedFileIndex] = useState(0);
  const [sourceContent, setSourceContent] = useState('');
  const [loadingSource, setLoadingSource] = useState(false);

  useEffect(() => {
    setActiveTab('preview');
    setViewport('desktop');
    setSelectedFileIndex(0);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [taskId]);

  useEffect(() => {
    if (!task || activeTab !== 'source') return;
    const file = task.sourceFiles[selectedFileIndex];
    if (!file) return;

    let cancelled = false;
    setLoadingSource(true);
    fetch(file.path)
      .then((res) => res.text())
      .then((text) => {
        if (!cancelled) {
          setSourceContent(text);
          setLoadingSource(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setSourceContent('Unable to load source file.');
          setLoadingSource(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [task, activeTab, selectedFileIndex]);

  if (!task) {
    return null;
  }

  const prevTask = TASKS.find((t) => t.id === task.id - 1);
  const nextTask = TASKS.find((t) => t.id === task.id + 1);
  const activeViewport = VIEWPORTS.find((v) => v.id === viewport) || VIEWPORTS[0];

  return (
    <section className="task-page">
      <div className="container">
        <Link to="/#tasks" className="task-breadcrumb">
          <ArrowLeft size={16} />
          Back to All Tasks
        </Link>

        <div className="glass-card task-hero-bar">
          <div>
            <div className="task-hero-meta">
              <span className="task-number">TASK {task.number}</span>
              <span
                className={`difficulty-badge difficulty-${task.difficulty.toLowerCase()}`}
              >
                {task.difficulty}
              </span>
            </div>
            <h1 className="task-hero-title">{task.title}</h1>
            <p className="task-hero-desc">{task.description}</p>
          </div>

          <a
            href={task.entryUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary btn-sm"
          >
            Open Standalone
            <ExternalLink size={15} />
          </a>
        </div>

        <div className="task-layout">
          <aside className="glass-card task-sidebar">
            <div>
              <h2 className="sidebar-heading">Requirements Fulfilled</h2>
              <ul className="requirements-list">
                {task.requirements.map((req) => (
                  <li key={req} className="requirement-item">
                    <CheckCircle2 size={16} className="requirement-icon" />
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="sidebar-heading">Technologies Used</h2>
              <div className="task-tech-list">
                {task.technologies.map((tech) => (
                  <span key={tech} className="task-tech-tag">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </aside>

          <div className="glass-card task-workspace">
            <div className="workspace-toolbar">
              <div className="workspace-tabs" role="tablist">
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'preview'}
                  className={`workspace-tab ${
                    activeTab === 'preview' ? 'workspace-tab--active' : ''
                  }`}
                  onClick={() => setActiveTab('preview')}
                >
                  <Eye size={15} />
                  Live Demonstration
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'source'}
                  className={`workspace-tab ${
                    activeTab === 'source' ? 'workspace-tab--active' : ''
                  }`}
                  onClick={() => setActiveTab('source')}
                >
                  <Code2 size={15} />
                  Inspect Source
                </button>
              </div>

              {activeTab === 'preview' && task.hasViewportControls && (
                <div className="viewport-switcher" aria-label="Viewport preview size">
                  {VIEWPORTS.map(({ id, label, icon: Icon }) => (
                    <button
                      key={id}
                      type="button"
                      className={`viewport-btn ${
                        viewport === id ? 'viewport-btn--active' : ''
                      }`}
                      onClick={() => setViewport(id)}
                    >
                      <Icon size={14} />
                      <span>{label}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {activeTab === 'preview' ? (
              <div className="preview-stage">
                <iframe
                  title={`Task ${task.number}: ${task.title}`}
                  src={task.entryUrl}
                  className="preview-frame"
                  style={{ width: activeViewport.width }}
                />
              </div>
            ) : (
              <div className="source-viewer">
                <div className="source-file-tabs">
                  {task.sourceFiles.map((file, index) => (
                    <button
                      key={file.path}
                      type="button"
                      className={`source-file-tab ${
                        selectedFileIndex === index ? 'source-file-tab--active' : ''
                      }`}
                      onClick={() => setSelectedFileIndex(index)}
                    >
                      {file.label}
                    </button>
                  ))}
                </div>
                <pre className="source-code-block">
                  <code>{loadingSource ? 'Loading source file...' : sourceContent}</code>
                </pre>
              </div>
            )}
          </div>
        </div>

        <div className="task-pager">
          {prevTask ? (
            <Link to={`/task/${prevTask.id}`} className="btn btn-secondary btn-sm">
              <ArrowLeft size={16} />
              Task {prevTask.number}: {prevTask.title}
            </Link>
          ) : (
            <span />
          )}

          {nextTask ? (
            <Link to={`/task/${nextTask.id}`} className="btn btn-primary btn-sm">
              Task {nextTask.number}: {nextTask.title}
              <ArrowRight size={16} />
            </Link>
          ) : (
            <Link to="/#tasks" className="btn btn-primary btn-sm">
              All Tasks Completed
              <ArrowRight size={16} />
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}

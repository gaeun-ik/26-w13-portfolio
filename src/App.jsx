import { useEffect, useRef, useState } from 'react'
import { profile, projects } from './data/projects.js'

const STAGE_FILTERS = [
  { id: 'all', label: '전체' },
  { id: 'foundation', label: '초기 웹 (4~5주)', test: (p) => p.week <= 5 },
  { id: 'interactive', label: '게임·앱 (6~8주)', test: (p) => p.week >= 6 && p.week <= 8 },
  { id: 'security', label: 'API·React·보안 (9~12주)', test: (p) => p.week >= 9 },
]

function getSystemDark() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches
}

function readStoredScheme() {
  try {
    const value = localStorage.getItem('color-scheme')
    return value === 'light' || value === 'dark' ? value : null
  } catch {
    return null
  }
}

function applyMetaScheme(scheme) {
  const meta = document.querySelector('meta[name="color-scheme"]')
  if (meta) {
    meta.content = scheme ?? 'light dark'
  }
}

function App() {
  const [activeFilter, setActiveFilter] = useState('all')
  const [selectedProject, setSelectedProject] = useState(null)
  const [storedScheme, setStoredScheme] = useState(() => readStoredScheme())
  const [systemDark, setSystemDark] = useState(() => getSystemDark())

  const dialogRef = useRef(null)

  const effectiveScheme = storedScheme ?? (systemDark ? 'dark' : 'light')
  const liveCount = projects.filter((p) => Boolean(p.url)).length

  const currentStage = STAGE_FILTERS.find((f) => f.id === activeFilter) ?? STAGE_FILTERS[0]
  const visibleProjects = currentStage.test ? projects.filter(currentStage.test) : projects

  // OS 테마 변경 및 다른 탭의 localStorage 동기화 (dark-mode / dark-mode-toggle 가이드)
  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)')
    const onMediaChange = (event) => setSystemDark(event.matches)
    media.addEventListener('change', onMediaChange)

    const onStorage = (event) => {
      if (event.key === 'color-scheme') {
        const next = event.newValue === 'light' || event.newValue === 'dark' ? event.newValue : null
        setStoredScheme(next)
        applyMetaScheme(next)
      }
    }
    window.addEventListener('storage', onStorage)

    return () => {
      media.removeEventListener('change', onMediaChange)
      window.removeEventListener('storage', onStorage)
    }
  }, [])

  // 선택된 프로젝트가 있을 때 네이티브 <dialog>를 showModal()로 열기
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (selectedProject && !dialog.open) {
      dialog.showModal()
    } else if (!selectedProject && dialog.open) {
      dialog.close()
    }
  }, [selectedProject])

  // closedby="any" 미지원 브라우저(Safari 등)용 라이트 디스미스 폴백
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return

    const isOutside = (event) => {
      const rect = dialog.getBoundingClientRect()
      return (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      )
    }

    let pressedOutside = false
    const onPointerDown = (event) => {
      pressedOutside = isOutside(event)
    }
    const onPointerUp = (event) => {
      if (pressedOutside && isOutside(event)) {
        dialog.close()
      }
      pressedOutside = false
    }

    dialog.addEventListener('pointerdown', onPointerDown)
    dialog.addEventListener('pointerup', onPointerUp)
    return () => {
      dialog.removeEventListener('pointerdown', onPointerDown)
      dialog.removeEventListener('pointerup', onPointerUp)
    }
  }, [])

  const handleToggleScheme = () => {
    const target = effectiveScheme === 'dark' ? 'light' : 'dark'
    const systemPref = systemDark ? 'dark' : 'light'

    if (target === systemPref) {
      try {
        localStorage.removeItem('color-scheme')
      } catch {
        // localStorage 차단 환경에서도 현재 화면 전환 유지
      }
      setStoredScheme(null)
      applyMetaScheme(null)
    } else {
      try {
        localStorage.setItem('color-scheme', target)
      } catch {
        // 저장 불가 시에도 현재 화면 전환 유지
      }
      setStoredScheme(target)
      applyMetaScheme(target)
    }
  }

  const handleDialogClose = () => {
    if (dialogRef.current) {
      dialogRef.current.returnValue = ''
    }
    setSelectedProject(null)
  }

  return (
    <div className="page-shell">
      <a href="#main-title" className="skip-link visually-hidden">
        본문으로 건너뛰기
      </a>

      <header className="site-header">
        <div className="container header-inner">
          <a href="#top" className="brand">
            <span className="brand-mark" aria-hidden="true">
              {profile.name ? profile.name.slice(0, 1) : 'P'}
            </span>
            <span>{profile.name || '포트폴리오'} · 웹콘텐츠 제작</span>
          </a>

          <div className="header-actions">
            <nav aria-label="주요 메뉴">
              <ul className="nav-links">
                <li>
                  <a href="#intro" className="nav-link">
                    소개
                  </a>
                </li>
                <li>
                  <a href="#projects" className="nav-link">
                    결과물 ({projects.length})
                  </a>
                </li>
                {profile.github && (
                  <li>
                    <a
                      href={profile.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="nav-link"
                    >
                      GitHub
                    </a>
                  </li>
                )}
              </ul>
            </nav>

            <button
              type="button"
              className="theme-toggle"
              onClick={handleToggleScheme}
              aria-label={
                effectiveScheme === 'dark'
                  ? '라이트 모드로 전환'
                  : '다크 모드로 전환'
              }
            >
              <span aria-hidden="true">{effectiveScheme === 'dark' ? '☀️' : '🌙'}</span>
              <span>{effectiveScheme === 'dark' ? '라이트 모드' : '다크 모드'}</span>
            </button>
          </div>
        </div>
      </header>

      <main id="top" className="container">
        <section id="intro" className="hero" aria-labelledby="main-title">
          <div>
            <p className="hero-eyebrow">2026 웹콘텐츠 제작 · 13주차 최종 포트폴리오</p>
            <h1 id="main-title" tabIndex={-1}>
              {profile.name || '이름을 입력하세요'}의 웹콘텐츠 포트폴리오
            </h1>
            <p className="hero-intro">
              {profile.intro || 'src/data/projects.js에서 한 줄 소개를 입력하세요'}
            </p>
          </div>

          <div className="hero-meta">
            <dl className="stats-list">
              <div className="stat-item">
                <dt>전체 결과물</dt>
                <dd>{projects.length}개 (4~12주차)</dd>
              </div>
              <div className="stat-item">
                <dt>배포 확인 완료</dt>
                <dd>
                  {liveCount} / {projects.length}개
                </dd>
              </div>
              <div className="stat-item">
                <dt>핵심 역량</dt>
                <dd>HTML·CSS · React · Web Crypto</dd>
              </div>
            </dl>

            <div className="hero-links">
              <a href="#projects" className="btn btn--primary">
                결과물 모아보기
              </a>
              {profile.github && (
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn"
                >
                  GitHub 프로필 열기
                </a>
              )}
            </div>
          </div>
        </section>

        <section id="projects" aria-labelledby="gallery-heading">
          <div className="gallery-header">
            <div className="gallery-title-group">
              <h2 id="gallery-heading">한 학기 결과물 갤러리</h2>
              <p className="gallery-subtitle" aria-live="polite">
                {currentStage.label} 기준 {visibleProjects.length}개의 프로젝트가 표시되고 있습니다.
              </p>
            </div>

            <div className="filter-group" role="group" aria-label="주차별 프로젝트 필터">
              {STAGE_FILTERS.map((filter) => {
                const count = filter.test ? projects.filter(filter.test).length : projects.length
                return (
                  <button
                    key={filter.id}
                    type="button"
                    className="filter-btn"
                    aria-pressed={activeFilter === filter.id}
                    onClick={() => setActiveFilter(filter.id)}
                  >
                    {filter.label} ({count})
                  </button>
                )
              })}
            </div>
          </div>

          <ul className="project-grid">
            {visibleProjects.map((project, index) => {
              const isLive = Boolean(project.url)
              const hasImage = Boolean(project.image)
              const isPriorityImage = activeFilter === 'all' && index === 0
              const isEagerImage = activeFilter === 'all' && index < 2

              return (
                <li key={project.repo} className="project-slot">
                  <article className="project-card">
                    {hasImage ? (
                      <img
                        className="card-media"
                        src={`./screenshots/${project.image}`}
                        alt={`${project.title} 실행 화면 스크린샷`}
                        width={1280}
                        height={800}
                        loading={isEagerImage ? undefined : 'lazy'}
                        decoding="async"
                        fetchPriority={isPriorityImage ? 'high' : undefined}
                      />
                    ) : (
                      <div className="card-media-placeholder">
                        <div>
                          <strong>배포 준비 중</strong>
                          <span>원격 Pages 연결 후 스크린샷이 표시됩니다</span>
                        </div>
                      </div>
                    )}

                    <header className="card-header">
                      <div className="card-badges">
                        <span className="week-badge">{project.week}주차</span>
                        <span
                          className={`status-badge ${
                            isLive ? 'status-badge--live' : 'status-badge--pending'
                          }`}
                        >
                          {isLive ? '배포됨' : '준비 중'}
                        </span>
                      </div>
                      <h3>{project.title}</h3>
                    </header>

                    <div className="card-content">
                      <p className="card-summary">{project.summary}</p>
                      {project.learned && <p className="card-learned">{project.learned}</p>}
                      {project.tools?.length > 0 && (
                        <ul className="tool-list" aria-label={`${project.title} 사용 기술`}>
                          {project.tools.map((tool) => (
                            <li key={tool} className="tool-chip">
                              {tool}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    <footer className="card-footer">
                      {isLive ? (
                        <a
                          href={project.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn--primary"
                          aria-label={`배포 사이트 열기: ${project.title} (새 창)`}
                        >
                          배포 사이트
                        </a>
                      ) : (
                        <span className="btn btn--disabled" aria-disabled="true">
                          준비 중
                        </span>
                      )}

                      {project.code && (
                        <a
                          href={project.code}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn"
                          aria-label={`저장소 보기: ${project.title} (새 창)`}
                        >
                          저장소
                        </a>
                      )}

                      <button
                        type="button"
                        className="btn btn--detail"
                        onClick={() => setSelectedProject(project)}
                      >
                        자세히 <span className="visually-hidden">보기: {project.title}</span>
                      </button>
                    </footer>
                  </article>
                </li>
              )
            })}
          </ul>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <p>
            © 2026 {profile.name || '최가은'} · 한국폴리텍대학 강서캠퍼스 사이버보안과 「웹콘텐츠 제작」
          </p>
          <p>React + Plain CSS · Modern Web Guidance 적용</p>
        </div>
      </footer>

      <dialog
        ref={dialogRef}
        className="project-dialog"
        closedby="any"
        aria-labelledby="project-dialog-title"
        onClose={handleDialogClose}
      >
        {selectedProject && (
          <div className="dialog-inner">
            <div className="dialog-header">
              <div>
                <span className="week-badge">{selectedProject.week}주차 실습</span>
                <h1 id="project-dialog-title">{selectedProject.title}</h1>
              </div>
              <button
                type="button"
                className="dialog-close"
                onClick={() => dialogRef.current?.close()}
              >
                닫기
              </button>
            </div>

            {selectedProject.image && (
              <img
                className="dialog-image"
                src={`./screenshots/${selectedProject.image}`}
                alt={`${selectedProject.title} 상세 미리보기`}
                width={1280}
                height={800}
                loading="lazy"
                fetchPriority="low"
              />
            )}

            <div className="dialog-section">
              <h2>결과물 설명</h2>
              <p>{selectedProject.summary}</p>
            </div>

            <div className="dialog-section">
              <h2>배운 점과 회고</h2>
              <p>{selectedProject.learned}</p>
            </div>

            {selectedProject.tools?.length > 0 && (
              <div className="dialog-section">
                <h2>사용 도구 및 기술</h2>
                <ul className="tool-list">
                  {selectedProject.tools.map((tool) => (
                    <li key={tool} className="tool-chip">
                      {tool}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="dialog-actions">
              {selectedProject.url ? (
                <a
                  href={selectedProject.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--primary"
                >
                  배포 사이트 열기
                </a>
              ) : (
                <span className="btn btn--disabled" aria-disabled="true">
                  배포 준비 중
                </span>
              )}
              {selectedProject.code && (
                <a
                  href={selectedProject.code}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn"
                >
                  GitHub 저장소 보기
                </a>
              )}
            </div>
          </div>
        )}
      </dialog>
    </div>
  )
}

export default App

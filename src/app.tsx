import { useState, useRef, useEffect } from 'preact/hooks'
import { doTheWork } from './worker/Worker'

export function App() {
  const [output, setOutput] = useState('')
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.scrollTop = textareaRef.current.scrollHeight
    }
  }, [output])

  return (
    <div className="d-flex flex-column vh-100">
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container-fluid">
          <a className="navbar-brand" href="#">Playground</a>
          <div class="d-flex">
            <button className="btn btn-primary btn-lg" onClick={async () => { const result = await doTheWork(); setOutput(prev => prev + result + '\n'); }}>Go!</button>
            <button className="btn btn-outline-warning btn-lg ms-2" onClick={() => setOutput('')}>Clear</button>
          </div>
        </div>
      </nav>
      <textarea ref={textareaRef} className="flex-grow-1 w-100 p-3 border-0 font-monospace" style={{ resize: 'none', outline: 'none' }} value={output} onInput={e => setOutput((e.target as HTMLTextAreaElement).value)} />
    </div>
  )
}

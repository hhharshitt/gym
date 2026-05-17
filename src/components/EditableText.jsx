import { useState, useRef, useEffect } from 'react'
import { useAdmin } from '../context/AdminContext'

/**
 * EditableText
 * Renders as a normal element when not in admin edit mode.
 * In edit mode, clicking it shows an inline textarea/input to edit the content.
 * 
 * Props:
 *   contentKey  - the key in AdminContext content store
 *   as          - element tag to render (default: 'span')
 *   className   - forwarded className
 *   style       - forwarded style
 *   multiline   - if true, uses textarea instead of input
 */
export default function EditableText({ contentKey, as: Tag = 'span', className = '', style = {}, multiline = false, children }) {
  const { editMode, get, updateContent } = useAdmin()
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState('')
  const inputRef = useRef(null)

  const value = get(contentKey)
  const displayValue = children !== undefined ? children : value

  useEffect(() => {
    if (editing && inputRef.current) {
      inputRef.current.focus()
      inputRef.current.select()
    }
  }, [editing])

  // Not in edit mode — render normally
  if (!editMode) {
    return <Tag className={className} style={style}>{displayValue}</Tag>
  }

  const startEdit = () => {
    setDraft(value)
    setEditing(true)
  }

  const save = () => {
    if (draft.trim()) updateContent(contentKey, draft.trim())
    setEditing(false)
  }

  const cancel = () => setEditing(false)

  const handleKey = (e) => {
    if (e.key === 'Escape') cancel()
    if (e.key === 'Enter' && !multiline) save()
  }

  if (editing) {
    return (
      <span className="inline-block relative" style={{ minWidth: '80px' }}>
        {multiline ? (
          <textarea
            ref={inputRef}
            value={draft}
            onChange={e => setDraft(e.target.value)}
            onKeyDown={handleKey}
            onBlur={save}
            rows={3}
            className={className}
            style={{
              ...style,
              background: 'rgba(255,45,45,0.08)',
              border: '1.5px solid #ff2d2d',
              borderRadius: '6px',
              outline: 'none',
              resize: 'vertical',
              padding: '4px 8px',
              width: '100%',
              minWidth: '200px',
              color: 'inherit',
              fontFamily: 'inherit',
              fontSize: 'inherit',
              lineHeight: 'inherit',
            }}
          />
        ) : (
          <input
            ref={inputRef}
            type="text"
            value={draft}
            onChange={e => setDraft(e.target.value)}
            onKeyDown={handleKey}
            onBlur={save}
            className={className}
            style={{
              ...style,
              background: 'rgba(255,45,45,0.08)',
              border: '1.5px solid #ff2d2d',
              borderRadius: '6px',
              outline: 'none',
              padding: '2px 8px',
              width: 'auto',
              minWidth: '120px',
              color: 'inherit',
              fontFamily: 'inherit',
              fontSize: 'inherit',
            }}
          />
        )}
        <span style={{
          position: 'absolute',
          bottom: '-20px',
          left: 0,
          fontSize: '10px',
          color: '#ff6b1a',
          whiteSpace: 'nowrap',
          pointerEvents: 'none',
        }}>
          ↵ Save · Esc Cancel
        </span>
      </span>
    )
  }

  return (
    <Tag
      className={className}
      style={{
        ...style,
        outline: '1.5px dashed rgba(255,45,45,0.5)',
        outlineOffset: '2px',
        borderRadius: '4px',
        cursor: 'text',
        position: 'relative',
      }}
      onClick={startEdit}
      title={`Click to edit: "${contentKey}"`}
    >
      {displayValue}
      <span style={{
        position: 'absolute',
        top: '-18px',
        left: 0,
        fontSize: '9px',
        background: '#ff2d2d',
        color: 'white',
        padding: '1px 5px',
        borderRadius: '3px',
        fontFamily: 'Inter, sans-serif',
        fontWeight: 600,
        letterSpacing: '0.05em',
        pointerEvents: 'none',
        whiteSpace: 'nowrap',
        zIndex: 9999,
        opacity: 0.9,
      }}>
        ✎ EDIT
      </span>
    </Tag>
  )
}

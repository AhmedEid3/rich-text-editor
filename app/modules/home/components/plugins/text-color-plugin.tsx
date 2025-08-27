import { useLexicalComposerContext } from '@lexical/react/LexicalComposerContext'
import { $patchStyleText } from '@lexical/selection'
import { $getSelection, $isRangeSelection } from 'lexical'

export default function TextColorPlugin() {
  const [editor] = useLexicalComposerContext()

  const applyColor = (color: string) => {
    editor.update(() => {
      const selection = $getSelection()
      if ($isRangeSelection(selection)) {
        $patchStyleText(selection, { color })
      }
    })
  }

  return (
    <input
      style={{
        width: '24px',
        alignSelf: 'center',
        cursor: 'pointer',
      }}
      type='color'
      onChange={e => applyColor(e.target.value)}
    />
  )
}

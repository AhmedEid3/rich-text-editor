import { useRef } from 'react'
import { Button, Container, Heading } from '@chakra-ui/react'

import BundledEditor from './components/editor'

export default function HomePage() {
  const editorRef = useRef(null)
  const log = () => {
    if (editorRef.current) {
      console.log(editorRef.current?.getContent())
    }
  }

  return (
    <Container>
      <Heading as='h1' size='4xl' mb={4}>
        Lexical Rich Text Editor
      </Heading>

      <BundledEditor
        onInit={(_evt, editor) => (editorRef.current = editor)}
        initialValue=''
        init={{
          height: 500,
          menubar: false,
          plugins: ['advlist', 'anchor', 'autolink', 'help', 'image', 'link', 'lists', 'searchreplace', 'table'],
          toolbar:
            'undo redo | blocks | ' +
            'bold italic forecolor | alignleft aligncenter ' +
            'alignright alignjustify | bullist numlist outdent indent | ' +
            'removeformat',
          content_style: 'body { font-family:Helvetica,Arial,sans-serif; font-size:14px }',
        }}
      />

      <Button my={4} onClick={log}>
        Log editor content
      </Button>
    </Container>
  )
}

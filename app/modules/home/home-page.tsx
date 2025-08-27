import { Container, Heading } from '@chakra-ui/react'

import Editor from './components/editor'

export default function HomePage() {
  return (
    <Container>
      <Heading as='h1' size='4xl' mb={4}>
        Lexical Rich Text Editor
      </Heading>

      <Editor />
    </Container>
  )
}

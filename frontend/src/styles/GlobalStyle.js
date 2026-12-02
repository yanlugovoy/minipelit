import { createGlobalStyle } from 'styled-components'

const GlobalStyle = createGlobalStyle`
  * {
    box-sizing: border-box;
  }

  body {
    margin: 0;
    font-family: Arial, sans-serif;
    background-color: #f5f3ff;
    color: #333;
  }

  button {
    font-family: inherit;
  }
`

export default GlobalStyle

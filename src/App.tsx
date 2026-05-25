import Counter from './components/Counter'
import ToggleButton from './components/ToggleButton'
import NameForm from './components/NameForm'
import CounterWithEffect from './components/CounterWithEffect'
import Card from './components/Card'
// import Button from './components/Button/Button'
import Text from './components/Text'
import StaticComponent from './components/StaticComponent'

import UserList from './components/UserList'
import UserListWithLoading from './components/UserListWithLoading'
import SearchPost from './components/SearchPost/SearchPost'

import CounterPro from './components/CounterPro'

import CounterProWithCustomHook from './components/CounterProWithCustomHook'
import { createContext, useContext, useState } from 'react'

import CounterProWithReactMemo from './components/CounterProWithReactMemo'


import Button from './components/Button'

import CounterTS from './components/CounterTS'
// import './App.css'

const ThemeContext = createContext() // Create a context to be share 

function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("light")

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === "light" ? "dark" : "light"))
  }
  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

function ThemeButton() {
  const { theme, toggleTheme } = useContext(ThemeContext); // This link call the data provided by other component
  return (
    <button onClick={toggleTheme} style={{ backgroundColor: theme === "light" ? "white" : "#333", color:  theme === "light" ? "black" : "white" }}>
      Cambiar tema
    </button>
  )
}


function greet(name: string): string{ // the first string types the prop, the second types the returned value
  return `Hola ${name}`
}

function App() {

  const handleClick = () => alert("Ya estoy clickeado!")
  console.log(greet("Anthuam"));
  
  return (
    <>
      {/* <Counter /> */}
      {/* <ToggleButton /> */}

      {/* <h1>Name Form </h1> */}
      {/* <NameForm /> */}

      {/* <h2>Counter with Effect</h2> */}
      {/* <CounterWithEffect /> */}

      {/* <Button blue>Hola</Button>

      <br />
      <Text  />

      <br />
      <StaticComponent />

      <br />

     */}
      {/* <CounterPro /> */}

      {/* <CounterProWithCustomHook /> */}

      {/* <CounterProWithReactMemo/>

      <ThemeProvider>
        <ThemeButton />
      </ThemeProvider> */}

      <Button onclick={handleClick} label="Click me"/>
      <CounterTS />
    </>
  )
}

export default App

import React from 'react'
import { createContext,useState } from 'react'

export const AppContext=createContext();

const ContextProvider = (props) => {
  const phone ="+1 1234567"
  return (
    <AppContext.Provider value={phone}>
      {props.children}
    </AppContext.Provider>
  )
}

export default ContextProvider

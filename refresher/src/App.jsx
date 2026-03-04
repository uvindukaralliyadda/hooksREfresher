import React from 'react'
import './App.css'
import {useState} from 'react';
import UseStateHooks from './components/useStateHooks';
import UseEffects from './components/UseEffects';
import './index.css'
import UseRefs from './components/UseRefs';
import UseMemos from './components/UseMemos';
import Callbacks from './components/Callbacks';

const App = () => {

  return (
    <div>
     <UseStateHooks/>
     <UseEffects/>
     <UseRefs/>
     <UseMemos/>
     <Callbacks/>
    </div>
  )
}

export default App

import './App.css'
import { Activity, useState } from 'react'

import FetchingComponent from './components/FetchingComponent'

type Tab = 'input' | 'fetching'

function App() {
  const [selected, setSelected] = useState<Tab>('input')

  return (
    <>
      <p>
        Try switching the tab.<br />
        First component is wrapped with Activity Component while the second one is using Conditional Rendering.
      </p>
      <div className='tab-menu'>
        <button onClick={() => setSelected('input')}>
          Input
        </button>
        <button onClick={() => setSelected('fetching')}>
          Data Fetching
        </button>
      </div>
      <div className='tab-item-layout'>
        <Activity mode={selected === 'input' ? 'visible' : 'hidden'}>
          <textarea
            placeholder='Text will not disappear when unmount.'
            rows={5}
          />
        </Activity>
        {selected === 'input' && <textarea
          placeholder='Text will disappear when unmount.'
          rows={5}
        />}
      </div>
      <div>
        <Activity mode={selected === 'fetching' ? 'visible' : 'hidden'}>
          <FetchingComponent />
        </Activity>
        {selected === 'fetching' && <FetchingComponent />}
      </div>
    </>
  )
}

export default App

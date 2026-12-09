import { useState, useCallback, useEffect, useRef } from 'react'
import { QRCodeCanvas } from 'qrcode.react'
import './App.css'

function App() {
  const [length, setLength] = useState(8)
  const [charAllowed, setCharAllowed] = useState(false)
  const [numberAllowed, setNumberAllowed] = useState(false)
  const [password, setPassword] = useState("")
  const [strength, setStrength] = useState("")

  const passwordRef = useRef(null)

  const passwordGenerator = useCallback( () => {
    let pass = ""
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghiklmnopqrstuvwxyz"

    if(charAllowed) str+="!@#$%^&*(){}~?>"
    if(numberAllowed) str+="0123456789"

    for(let i = 1; i <= length; i++){
      let char = Math.floor(Math.random() * str.length + 1)
      pass+= str.charAt(char)

    }
    setPassword(pass)

    if(length < 8 ){
      setStrength("Weak")
    }else if(length < 12){
      setStrength("Medium")
    }else{
      setStrength("Strong")
    }


  } , [length, charAllowed, numberAllowed, setPassword])

  const copyPasswordToClipboard = useCallback( () => {
    passwordRef.current?.select()
    alert("Copied!")
    // passwordRef.current?.setSelectionRange(0, 3)   SELECTS ONLY STARTING 3 CHARACTERS
    window.navigator.clipboard.writeText(password)
  } , [password])

  const downloadQR = () => {
  const canvas = document.querySelector("canvas")
  if (!canvas) return

  const url = canvas.toDataURL("image/png")

  const link = document.createElement("a")
  link.download = "password-qr.png"
  link.href = url
  link.click()
}

  useEffect(() => {
    passwordGenerator()
  }, [length, charAllowed, numberAllowed, passwordGenerator])

  return (  
    <>
      {/* <h1 className = 'text-4xl text-center text-white'>Password Generator</h1> */}
      <div className = "w-full max-w-md mx-auto shadow-md rounded-lg px-4 my-8 text-orange-500 bg-gray-800">
        <h1 className="text-white text-center my-3">Password Generator</h1>
        <div className = "flex shadow rounded-lg overflow-hidden mb-4 ">
          <input
              type = "text"
              value = {password}
              className= "outline-none w-full py-1 px-3 text-black bg-pink-200 mb-5"
              placeholder = "password"
              readOnly
              ref = {passwordRef}
          />   
          <button  onClick = {copyPasswordToClipboard} className = "bg-blue-500 text-white px-4 h-8 rounded-r-lg">copy</button>
        </div>
        <div className = "flex text-sm gap-x-2">
          <div className = "flex items-center gap-x-1">
            <input 
               type= "range"
               min={6}
               max = {100}
               value = {length}
               className = "cursor-pointer"
               onChange={(e) => setLength(Number(e.target.value))}>
              </input>
               <label className = "px-3 " >Length : {length}</label>
          </div>
          <div classname = "flex items-center gap-x-1">
            <input 
               type = "checkbox"
               defaultChecked = {charAllowed}
               id = "characterInput"
               onChange = { ()=> {
                setCharAllowed( (prev) => !prev)
               }}
              />
              <label className= "px-1">Characters</label> 
          </div>
          <div>
            <input 
               type = "checkbox"
               defaultChecked = {charAllowed}
               id = "NumberrInput"
               onChange = { ()=> {
                setNumberAllowed( (prev) => !prev)
               }}
              />
              <label className= "px-1">Numbers</label>

          </div>

        </div>
        <div className="flex flex-col items-center my-4">
           <QRCodeCanvas
              value={password}
              size={180}
              bgColor="#ffffff"
              fgColor="#000000"
              level="H"
            />

          <button
             onClick={downloadQR}
             className="mt-3 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded"
          >
             Download QR
          </button>
          <p className="text-center text-white mt-2">
                Strength: {strength}
            </p>
       </div>
      </div>
    </>
  )
}

export default App

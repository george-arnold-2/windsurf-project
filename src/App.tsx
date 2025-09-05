import Calculator from './components/Calculator'

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-300 py-12">
      <div className="container mx-auto px-4">
        <h1 className="text-5xl font-light text-center text-gray-800 mb-12 tracking-wide">
          Calculator
        </h1>
        <Calculator />
      </div>
    </div>
  )
}

export default App

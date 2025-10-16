

const Categorias = ({categorias,filtroItems}) => {

  const produtos=(categoria)=>{
    switch(categoria.toLowerCase()){
      case "game":
        return;
      case "acao":
        return;
      case "aventura":
        return;
      case "rpg":
        return;
      default:
        return null;
    }
  }

  return (
    <nav className="flex justify-center flex-wrap gap-4 mb-12">
      {categorias.map((categoria, index) => (
        <button
          key={index}
          onClick={() => filtroItems(categoria)}
          className="bg-blue-900 text-white border-none rounded-lg px-5 py-3 text-base cursor-pointer transition-all duration-300 ease-in-out shadow-md hover:bg-blue-700 hover:scale-105 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-gray-900 focus:ring-opacity-50 focus:bg-gray-900"
        >
          {produtos(categoria)}
          {categoria}
        </button>
      ))}
    </nav>
  )
}

export default Categorias
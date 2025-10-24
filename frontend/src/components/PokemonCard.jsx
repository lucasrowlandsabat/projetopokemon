
const PokemonCard = ({pokemon,error}) => {

    if(error){
        return(
            <div>
                <h2>Erro</h2>
                <p>{error}</p>
            </div>
        )
    }
//verifica se a variavel pokemon estiver vazia, nula ou indefinida
    if(!pokemon){
        return null;
    }

    //define a cor de fundo como base
    const bgColor='bg-gray-100';


  return (
    <div className={`${bgColor}`}>
        <div>
            {/* Obtém o valor da string do campo id e um objeto  */}
            {/* padStart-metodo de string que preenche a string atual com um caractere especifico */}
            <span>#{String(pokemon.id).padStart(3,'0')}</span>
            <h1>{pokemon.name}</h1>
            <img
                src={pokemon.image}
                alt={pokemon.name}
            />
        </div>
        {/* Tipo */}
        <div>
            {pokemon.type.map(type =>(
                <span key={type}>
                    {type}
                </span>
            ))}
        </div>
        {/* descrição */}

        <p>
            {pokemon.description}
        </p>
        {/* Habilidades */}
        <div>
            <div>
                <p>Altura:</p>
                <p>{pokemon.height}</p>
            </div>
            <div>
                <p>Peso:</p>
                <p>{pokemon.weight}</p>
            </div>
        </div>

        <div>
            <p>Habilidades</p>
            <div>
                {pokemon.abilites.map(ability=>(
                    <span key={ability}>
                        {ability}
                    </span>
                ))}
            </div>
        </div>
    </div>
  )
}

export default PokemonCard
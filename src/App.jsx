import { useEffect, useRef, useState } from "react";

// const pokemons = [
//   { id: 1, name: "BulBul" },
//   { id: 2, name: "Charmander" },
//   { id: 3, name: "Squirtle" },
//   { id: 4, name: "Pikachu" },
//   { id: 5, name: "Jigglypuff" },
//   { id: 6, name: "Meowth" },
//   { id: 7, name: "Eevee" },
//   { id: 8, name: "Snorlax" },
//   { id: 9, name: "Gengar" },
//   { id: 10, name: "Mewtwo" },
// ];

const App = () => {
  const [inputValue, setInputValue] = useState("");
  const [selected, setSelected] = useState(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [pokemons, setPokemons] = useState([]);
  const inputRef = useRef(null);

  useEffect(() => {
    fetch("http://localhost:3000/POKEMONS")
      .then((response) => response.json())
      .then((json) => setPokemons(json))
      .catch((error) => console.error("Ошибка загрузки покемонов:", error));
  }, []);

  const renderPrompt = () => {
    if (!inputValue) return null;
    const lowerInputValue = inputValue.toLowerCase();
    const filtered = pokemons.filter((item) =>
      item.name.toLowerCase().includes(lowerInputValue)
    );

    return filtered.map((item) => (
      <li key={item.id} className="list" onClick={() => handleSelect(item)}>
        <button type="button">{item.name}</button>
      </li>
    ));
  };

  const renderCard = () => {
    if (selected && isSubmitted) {
      return (
        <article>
          <h1>{selected.name}</h1>
          <h6>ID: {selected.id}</h6>
        </article>
      );
    }
    return null;
  };

  const handleChange = (e) => {
    setInputValue(e.target.value);
  };

  const handleSelect = (item) => {
    setSelected(item);
    setInputValue("");
    inputRef.current.disabled = true;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (selected) {
      setIsSubmitted(true);
    }
  };

  const handleReset = () => {
    setSelected(null);
    setIsSubmitted(false);
    renderCard();
    inputRef.current.disabled = false;
  };

  return (
    <div>
      <form className="form" onSubmit={handleSubmit} onReset={handleReset}>
        <h2 className="title">Who is your favorite Pokemon?</h2>
        <input
          type="text"
          name="text"
          id="text"
          autoComplete="off"
          placeholder="starting type text..."
          value={selected ? selected.name : inputValue}
          onChange={handleChange}
          ref={inputRef}
        />
        <div className="container-prompt">
          <ul className="prompt">{renderPrompt()}</ul>
        </div>
        <div className="buttons">
          <button type="submit">Submit</button>
          <button type="reset">Reset</button>
        </div>
      </form>
      {renderCard()}
    </div>
  );
};

export default App;

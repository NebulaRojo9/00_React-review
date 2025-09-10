import ListGroup from "./components/ListGroup";
import Alert from "./components/Alert";

// PascaleCase convention
function App() {
  //JSX element
  let people = [
    "Maja Salvador",
    "Empress Schuck",
    "Jillian Ward",
    "Lilet Esteban",
    "Jaclyn Jose",
    "Ken Chan",
    "Gabbi Garcia",
  ];
  let places = [
    "Antique",
    "Bukidnon",
    "Siquijor",
    "Cagayan de Oro",
    "Muntinlupa City",
    "Batanes",
    "Batangas",
    "Guimaras",
    "Tacloban",
    "Cotabato",
    "Tawi-tawi",
  ];

  const handleSelectItem = (item: string) => {
    console.log(item);
  };

  return (
    <div>
      <Alert>
        {" "}
        This is a sample code <strong> and this is a bolded text</strong>.{" "}
      </Alert>
      <ListGroup
        items={places}
        heading="Mga Lugar"
        onSelectItem={handleSelectItem}
      />


      <Alert>
        <div> Halina't ipakilala natin ang mga Pinoy celebrities</div>
        <div> Puwede magmultiple line comments dito</div>
      </Alert>
      <ListGroup
        items={people}
        heading="Mga Katauhan"
        onSelectItem={handleSelectItem}
      />
    </div>
  );
}

export default App;

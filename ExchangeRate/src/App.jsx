import "./App.css";
import ConverterForm from "./components/ConverterForm";

const App = () => {
  return (
    <div className="currency-converter">
      <h1 className="converter-Title">Currency Converter</h1>
      <ConverterForm />
    </div>
  );
};

export default App;

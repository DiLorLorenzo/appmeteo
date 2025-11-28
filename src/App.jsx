import "./App.css";

import { useState } from "react";
import { Container, Row, Col, Spinner, Alert } from "react-bootstrap";
import SearchBar from "./components/SearchBar.jsx";
import CityCard from "./components/CityCard.jsx";

function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [cards, setCards] = useState([]);
  const handleSearch = async () => {
    if (!searchTerm.trim()) return;

    setIsLoading(true);
    setError(null);

    try {
      const url = `https://api.openweathermap.org/data/2.5/forecast?q=${encodeURIComponent(
        searchTerm
      )}&units=metric&lang=it&appid=8c213aae94d24bcb33da8a0f54e3d6e1`;

      const response = await fetch(url);

      if (!response.ok) {
        if (response.status === 404) {
          throw new Error(
            "Città non trovata. Usa il formato Nome,CodicePaese (es. Napoli,IT)."
          );
        }
        throw new Error("Errore nel recupero dei dati meteo.");
      }

      const data = await response.json();

      const cityName = data.city.name;
      const country = data.city.country;

      const newCard = {
        id: `${cityName}-${country}-${Date.now()}`,
        forecast: data,
      };

      setCards((prev) => {
        const withoutDuplicate = prev.filter(
          (c) =>
            !(
              c.forecast.city.name === cityName &&
              c.forecast.city.country === country
            )
        );
        const updated = [newCard, ...withoutDuplicate];
        return updated.slice(0, 6);
      });
      setSearchTerm("");
    } catch (err) {
      console.error(err);
      setError(err.message || "Si è verificato un errore.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleRemoveCard = (idToRemove) => {
    setCards((prev) => prev.filter((card) => card.id !== idToRemove));
  };

  return (
    <Container
      fluid
      className="min-vh-100 d-flex flex-column justify-content-center"
    >
      {/* TITOLO + SEARCHBAR */}
      <Row className="justify-content-center">
        <Col xs={12} className="text-center">
          <h1 className="mb-4 customTitle ">Eolo</h1>

          <SearchBar
            value={searchTerm}
            onChange={setSearchTerm}
            onSearch={handleSearch}
          />

          {isLoading && (
            <div className="mt-3 d-flex justify-content-center align-items-center gap-2">
              <Spinner animation="border" size="sm" />
              <span>Caricamento dati meteo...</span>
            </div>
          )}

          {error && (
            <Alert variant="danger" className="mt-3">
              {error}
            </Alert>
          )}
        </Col>
      </Row>

      {/* CARD METEO */}
      <Row className="justify-content-center mt-4">
        <Col xs={12}>
          {!isLoading && cards.length === 0 && !error && (
            <p className="text-muted text-center">
              Che tempo che fa? Chi può saperlo meglio di Eolo !
            </p>
          )}

          {cards.length > 0 && (
            <Row className="g-3">
              {cards.map((card) => (
                <Col key={card.id} xs={12} md={12} lg={4} className="d-flex">
                  <CityCard
                    forecast={card.forecast}
                    onRemove={() => handleRemoveCard(card.id)}
                  />
                </Col>
              ))}
            </Row>
          )}
        </Col>
      </Row>
    </Container>
  );
}

export default App;

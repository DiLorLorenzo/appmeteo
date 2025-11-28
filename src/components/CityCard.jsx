import { Card, Button } from "react-bootstrap";

function CityCard({ forecast, onRemove }) {
  if (!forecast || !forecast.city || !forecast.list?.length) return null;

  const city = forecast.city;
  const list = forecast.list;

  // Raggruppo le previsioni per giorno
  const groupsByDate = {};
  list.forEach((item) => {
    const [dateStr] = item.dt_txt.split(" ");
    if (!groupsByDate[dateStr]) {
      groupsByDate[dateStr] = [];
    }
    groupsByDate[dateStr].push(item);
  });

  const allDates = Object.keys(groupsByDate).sort();

  // Prendo al massimo 3 giorni: oggi + prossimi 2
  const selectedDates = allDates.slice(0, 3);

  const dailySummaries = selectedDates.map((dateStr) => {
    const entries = groupsByDate[dateStr];

    let minTemp = Infinity;
    let maxTemp = -Infinity;

    entries.forEach((entry) => {
      if (entry.main.temp_min < minTemp) minTemp = entry.main.temp_min;
      if (entry.main.temp_max > maxTemp) maxTemp = entry.main.temp_max;
    });

    const label = new Date(entries[0].dt * 1000).toLocaleDateString("it-IT", {
      weekday: "long",
      day: "2-digit",
      month: "2-digit",
    });

    const description = entries[0].weather[0].description;
    const feelsLike = entries[0].main.feels_like;
    const windSpeed = entries[0].wind.speed;

    const capitalize = (s) => s.charAt(0).toUpperCase() + s.slice(1);

    return {
      dateStr,
      label,
      min: Math.round(minTemp),
      max: Math.round(maxTemp),
      description: capitalize(description),
      feelsLike: Math.round(feelsLike),
      windSpeed: Math.round(windSpeed),
    };
  });

  if (dailySummaries.length === 0) return null;

  const todaySummary = dailySummaries[0];
  const nextTwoSummaries = dailySummaries.slice(1, 3);

  return (
    <Card className="shadow-sm w-100 h-100 custom-card">
      <Card.Body className="d-flex flex-column justify-content-between">
        <div>
          <Card.Title className="mb-1">
            {city.name} <span className="text-muted">({city.country})</span>
          </Card.Title>
        </div>

        <div className="mb-3">
          <div className="fw-semibold">{todaySummary.label}</div>
          <div className="text-muted small mb-1">Oggi</div>
          <div className="mb-1">
            <strong>Min:</strong> {todaySummary.min}°C{" "}
            <strong className="ms-2">Max:</strong> {todaySummary.max}°C
          </div>
          <div className="mb-1">
            <strong>Percepita:</strong> {todaySummary.feelsLike}°C
          </div>
          <div className="mb-0">
            <strong>Vento:</strong> {todaySummary.windSpeed} m/s
          </div>
        </div>

        {nextTwoSummaries.length > 0 && (
          <div className="d-flex flex-column gap-2 mb-3">
            {nextTwoSummaries.map((day) => (
              <div
                key={day.dateStr}
                className="d-flex justify-content-between align-items-center"
              >
                <div>
                  <div className="fw-semibold">{day.label}</div>
                  <div className="text-muted small">{day.description}</div>
                </div>
                <div className="text-end">
                  <div>
                    <strong>{day.max}°C</strong>
                  </div>
                  <div className="text-muted small">min {day.min}°C</div>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="d-flex justify-content-end">
          <Button variant="outline-danger" size="sm" onClick={onRemove}>
            Elimina
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
}

export default CityCard;

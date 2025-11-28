import { Form, Button, InputGroup } from "react-bootstrap";

function SearchBar({ value, onChange, onSearch }) {
  const handleSubmit = (event) => {
    event.preventDefault();
    onSearch();
  };

  return (
    <Form onSubmit={handleSubmit} className="w-100">
      <InputGroup className="w-100 input">
        <Form.Control
          type="text"
          placeholder="Es. Napoli,IT"
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
        <Button type="submit" variant="secondary">
          <i class="bi bi-wind"></i>
        </Button>
      </InputGroup>
    </Form>
  );
}

export default SearchBar;

import { Container, Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

export default function CookingTips() {
  const navigate = useNavigate();

  function goBack() {
    navigate('/');
  }

  return (
    <Container className="my-4">
      <h1>Cooking Tips</h1>
      <p>
        <ul>
          <li>Always taste as you go to adjust seasoning.</li>
          <li>Let meat rest before slicing to keep it juicy.</li>
          <li>Use sharp knives, they make prep faster and safer.</li>
        </ul>
      </p>
      <Button variant="secondary" onClick={goBack}>
        Back to Recipes
      </Button>
    </Container>
  );
}

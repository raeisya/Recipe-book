import { Container, Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

export default function RecipeHome() {
  const navigate = useNavigate();

  function goToTips() {
    navigate('/tips');
  }

  return (
    <Container className="my-4">
      <h1>Welcome to My Recipe Book</h1>
      <p>
        Discover delicious recipes and explore creative cooking ideas to spice
        up your meals!
      </p>
      <Button variant="primary" onClick={goToTips}>
        View Cooking Tips
      </Button>
    </Container>
  );
}

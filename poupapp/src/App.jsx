import { Aside } from "./components/Aside";
import { Container } from "./components/Container";
import { Main } from "./components/Main";
import { SearchInput } from "./components/SearchInput";
import { Typography } from "./components/Typography";
import Card from "./components/Card";
import { DailyBudget } from "./components/DailyBudget";
import { SavingStatus } from "./components/SavingStatus";
import { Transactions } from "./components/Transactions"
import styles from './app.module.css'
import { MyAcount } from "./components/MyAcount";



function App() {
  return (
    <Container>
      <Aside />
      <Main>
        <SearchInput />
        <div>
          <Typography variant="h1">Olá Pedro</Typography>
          <Typography variant="body">
            Veja como estão suas finanças hoje.
          </Typography>
        </div>
        <section className={styles.grid}>
          <Card>
            <Card.Header>Orçamento diário disponível:</Card.Header>
            <Card.Body>
              <DailyBudget value={200} />
            </Card.Body>
          </Card>

          <Card>
            <Card.Header>Progresso da meta financeira</Card.Header>
            <Card.Body>
              <SavingStatus percent={100}/>
            </Card.Body>
          </Card>

          <Card>
            <Card.Header>Movimentação financeira</Card.Header>
            <Card.Body>
              <Transactions/>
            </Card.Body>
          </Card>

          <Card>
            <Card.Header>Minhas contas</Card.Header>
            <Card.Body>
              <MyAcount/>
            </Card.Body>
          </Card>
        </section>
      </Main>
    </Container>
  );
}

export default App;

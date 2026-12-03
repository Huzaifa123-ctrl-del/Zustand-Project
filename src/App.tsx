import { Box, Container, Typography } from "@mui/material";
import AddHabitForm from "./components/addHabitForm";
import HabitList from "./components/HabitList";
import useHabitStore from "./store/store";
import { useEffect } from "react";

function App() {
  const {fetchHabits} = useHabitStore();
  useEffect(() => {
    fetchHabits();
  }, []);
  return (
    <Container maxWidth="md">
      <Box sx={{ mt: 4 }}>
        <Typography variant="h2" component="h1" gutterBottom align="center">
          Habit Tracker
        </Typography>
        {/* form */}
        <AddHabitForm />
        {/* list */}
        <HabitList />
      </Box>
    </Container>
  );
}

export default App;

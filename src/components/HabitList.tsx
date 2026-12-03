import { Box, Paper, Grid, Typography, Button, LinearProgress } from "@mui/material";
import useHabitStore from "../store/store";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import DeleteIcon from "@mui/icons-material/Delete";
import type { Habit } from "../store/store";

const HabitList = () => {
  const { habits, removeHabit, toggleHabit } = useHabitStore();

  // Local date (Pakistan time) YYYY-MM-DD format me
  const today = new Date().toLocaleDateString("en-CA");

  const getStreak = (habit: Habit) => {
    let streak = 0;
    const currentDate = new Date();

    while (true) {
      const dateStr = currentDate.toLocaleDateString("en-CA");
      if (habit.completedDates.includes(dateStr)) {
        streak++;
        currentDate.setDate(currentDate.getDate() - 1);
      } else {
        break;
      }
    }
    return streak;
  };

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 2, mt: 4 }}>
      {habits.map((habit) => {
        const isCompleted = habit.completedDates.includes(today);
        const streak = getStreak(habit);
        const progress = Math.min((streak / 30) * 100, 100);

        return (
          <Paper key={habit.id} elevation={2} sx={{ p: 2 }}>
            <Grid container spacing={2} alignItems="center">
              <Grid size={{ xs: 12, sm: 6 }}>
                <Typography variant="h6">{habit.name}</Typography>
                <Typography variant="body2" color="text.secondary">
                  {habit.frequency}
                </Typography>
              </Grid>

              <Grid size={{ xs: 12, sm: 6 }}>
                <Box
                  sx={{ display: "flex", justifyContent: "flex-end", gap: 1 }}
                >
                  <Button
                    variant="outlined"
                    color={isCompleted ? "success" : "primary"}
                    startIcon={<CheckCircleIcon />}
                    onClick={() => toggleHabit(habit.id, today)}
                  >
                    {isCompleted ? "Completed" : "Mark Complete"}
                  </Button>
                  <Button
                    variant="outlined"
                    color="error"
                    startIcon={<DeleteIcon />}
                    onClick={() => removeHabit(habit.id)}
                  >
                    Delete
                  </Button>
                </Box>
              </Grid>
            </Grid>
            <Box sx={{ mt: 2 }}>
              <Typography>Current Streak: {streak}</Typography>
              <LinearProgress variant="determinate" value={progress} />
            </Box>
          </Paper>
        );
      })}
    </Box>
  );
};

export default HabitList;

import { List, ListItem, ListItemText, Typography } from "@mui/material";
import axios from "axios";
import {useEffect, useState } from "react"

interface Activity {
  id: string;
  title: string;
  date: string;
  description: string;
  category: string;
  city: string;
  venue: string;
}

function App() {
  const [activities, setActivities] = useState<Activity[]>([]);

  useEffect(() => {
    axios.get<Activity[]>('https://localhost:5001/api/activities')  // Fixed typo
      .then(response => setActivities(response.data))
  }, [])

  return (
    <>
      <Typography variant='h3'>Reactivities</Typography>
      <List>
        {activities.map((activity) => (  // Implicit return with ()
          <ListItem key={activity.id}>
              <ListItemText>{activity.title}</ListItemText>
          </ListItem>  // Added key prop
        ))}
      </List>
    </>
  )
}

export default App
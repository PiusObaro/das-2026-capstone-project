
import { useEffect, useState } from "react";

import { QRCodeSVG } from "qrcode.react";
import {
  Alert,
  AppBar,
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  Chip,
  CircularProgress,
  Container,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Toolbar,
  TextField,
  Typography,
  MenuItem,
} from "@mui/material";

import EventIcon from "@mui/icons-material/Event";
import LocationOnIcon from "@mui/icons-material/LocationOn";

import {
  getEvents,
  login,
  signup,
  createBooking,
  payBooking,
  getMyTickets,
  getMyEvents,
  createEvent,
  getOrganizerBookings,
  addTicketTier,
  publishEvent,
  assignStaff,
  checkInTicket,
} from "./api.js";
function App() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [selectedTier, setSelectedTier] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loginOpen, setLoginOpen] = useState(false);
  const [signupOpen, setSignupOpen] = useState(false);
const [signupName, setSignupName] = useState("");
const [signupEmail, setSignupEmail] = useState("");
const [signupPassword, setSignupPassword] = useState("");
const [signupRole, setSignupRole] = useState("attendee");
const [signupError, setSignupError] = useState("");
const [signupLoading, setSignupLoading] = useState(false);
const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
const [token, setToken] = useState("");
const [currentUser, setCurrentUser] = useState(null);
console.log("Logged-in user details:", JSON.stringify(currentUser, null, 2));
console.log("User role:", currentUser?.role);
const [loginError, setLoginError] = useState("");
const [bookingLoading, setBookingLoading] = useState(false);
const [bookingError, setBookingError] = useState("");
const [bookingSuccess, setBookingSuccess] = useState("");
const [bookingReference, setBookingReference] = useState("");
const [myTickets, setMyTickets] = useState([]);
const [myEvents, setMyEvents] = useState([]);
const [organizerLoading, setOrganizerLoading] = useState(false);
const [organizerError, setOrganizerError] = useState("");
const [organizerBookings, setOrganizerBookings] = useState([]);
const [bookingsLoading, setBookingsLoading] = useState(false);
const [bookingsError, setBookingsError] = useState("");
const [eventTitle, setEventTitle] = useState("");
const [eventCity, setEventCity] = useState("");
const [eventVenue, setEventVenue] = useState("");
const [eventDate, setEventDate] = useState("");
const [tierName, setTierName] = useState("");
const [tierPrice, setTierPrice] = useState("");
const [tierCapacity, setTierCapacity] = useState("");
const [publishLoading, setPublishLoading] = useState(false);
const [publishError, setPublishError] = useState("");
const [tierLoading, setTierLoading] = useState(false);
const [tierError, setTierError] = useState("");
const [ticketsLoading, setTicketsLoading] = useState(false);
const [ticketsError, setTicketsError] = useState("");

// Staff assignment form.
const [staffName, setStaffName] = useState("");
const [staffEmail, setStaffEmail] = useState("");
const [staffPassword, setStaffPassword] = useState("");
const [staffEventId, setStaffEventId] = useState("");
const [staffLoading, setStaffLoading] = useState(false);
const [staffError, setStaffError] = useState("");
const [staffSuccess, setStaffSuccess] = useState("");

// Staff ticket check-in form.
const [qrTicketInput, setQrTicketInput] = useState("");
const [checkInLoading, setCheckInLoading] = useState(false);
const [checkInError, setCheckInError] = useState("");
const [checkInSuccess, setCheckInSuccess] = useState("");

async function loadEvents() {
  try {
    const result = await getEvents();
    setEvents(result.events);
  } catch (err) {
    setError(err.message);
  } finally {
    setLoading(false);
  }
}


async function handleCheckIn(event) {
  event.preventDefault();

  setCheckInLoading(true);
  setCheckInError("");
  setCheckInSuccess("");

  try {
    const result = await checkInTicket(
      qrTicketInput.trim(),
      token
    );

    setCheckInSuccess(result.message);
    setQrTicketInput("");
  } catch (err) {
    setCheckInError(err.message);
  } finally {
    setCheckInLoading(false);
  }
}


async function loadOrganizerBookings(token) {
  setBookingsLoading(true);
  setBookingsError("");

  try {
    const result = await getOrganizerBookings(token);
    setOrganizerBookings(result.bookings);
  } catch (err) {
    setBookingsError(err.message);
  } finally {
    setBookingsLoading(false);
  }
}

useEffect(() => {
  loadEvents();
}, []);

  async function handleSignup() {
  try {
    setSignupError("");
    setSignupLoading(true);

    const result = await signup({
      name: signupName,
      email: signupEmail,
      password: signupPassword,
      role: signupRole,
    });

    setToken(result.token);
    setCurrentUser(result.user);

    if (result.user.role === "attendee") {
      await loadMyTickets(result.token);
    }

    setSignupOpen(false);
    setSignupName("");
    setSignupEmail("");
    setSignupPassword("");
    setSignupRole("attendee");
  } catch (err) {
    setSignupError(err.message);
  } finally {
    setSignupLoading(false);
  }
}

  async function loadMyTickets(authToken) {
  try {
    setTicketsLoading(true);
    setTicketsError("");

    const result = await getMyTickets(authToken);

    setMyTickets(result.bookings);
  } catch (err) {
    setTicketsError(err.message);
  } finally {
    setTicketsLoading(false);
  }
}

async function loadMyEvents(authToken) {
  setOrganizerLoading(true);
  setOrganizerError("");

  try {
    const result = await getMyEvents(authToken);
    setMyEvents(result.events);
  } catch (err) {
    setOrganizerError(err.message);
  } finally {
    setOrganizerLoading(false);
  }
}

async function handleCreateEvent(event) {
  event.preventDefault();

  setOrganizerLoading(true);
  setOrganizerError("");

  try {
    await createEvent(
      {
        title: eventTitle,
        city: eventCity,
        venue: eventVenue,
        date: eventDate,
      },
      token
    );

    setEventTitle("");
    setEventCity("");
    setEventVenue("");
    setEventDate("");

    await loadMyEvents(token);
    await loadEvents();
  } catch (err) {
    setOrganizerError(err.message);
  } finally {
    setOrganizerLoading(false);
  }
}
  async function handleLogin() {
  try {
    setLoginError("");

    const result = await login({
      email,
      password,
    });

    setToken(result.token);
    setCurrentUser(result.user);
    
    if (result.user.role === "attendee") {
  await loadMyTickets(result.token);
}

    setLoginOpen(false);
    setEmail("");
    setPassword("");
  } catch (err) {
    setLoginError(err.message);
  }
}

async function handleAddTicketTier(eventId) {
  setTierLoading(true);
  setTierError("");

  try {
    await addTicketTier(
      eventId,
      {
        name: tierName,
        priceCents: Math.round(Number(tierPrice) * 100),
        capacity: Number(tierCapacity),
      },
      token
    );

    setTierName("");
    setTierPrice("");
    setTierCapacity("");

    await loadMyEvents(token);
  } catch (err) {
    setTierError(err.message);
  } finally {
    setTierLoading(false);
  }
}

async function handlePublishEvent(eventId) {
  setPublishLoading(true);
  setPublishError("");

  try {
    await publishEvent(eventId, token);

    await loadMyEvents(token);
    await loadEvents();
  } catch (err) {
    setPublishError(err.message);
  } finally {
    setPublishLoading(false);
  }
}


async function handleAssignStaff(event) {
  event.preventDefault();

  setStaffLoading(true);
  setStaffError("");
  setStaffSuccess("");

  try {
    const result = await assignStaff(
      staffEventId,
      {
        name: staffName,
        email: staffEmail,
        password: staffPassword,
      },
      token
    );

    setStaffSuccess(
      `Staff member ${result.staff.name} assigned successfully.`
    );

    setStaffName("");
    setStaffEmail("");
    setStaffPassword("");
    setStaffEventId("");
  } catch (err) {
    setStaffError(err.message);
  } finally {
    setStaffLoading(false);
  }
}


async function handleBooking() {
  if (!currentUser || !token) {
    setBookingError("Please log in before booking tickets.");
    setLoginOpen(true);
    return;
  }

  if (currentUser.role !== "attendee") {
    setBookingError("Only attendees can book tickets.");
    return;
  }

  if (!selectedTier) {
    setBookingError("Please select a ticket type.");
    return;
  }

  if (quantity < 1 || quantity > selectedTier.available) {
    setBookingError("Please select a valid ticket quantity.");
    return;
  }

  try {
    setBookingLoading(true);
    setBookingError("");
    setBookingSuccess("");

const result = await createBooking(
  selectedTier.id,
  quantity,
  token,
  currentUser.name
);

setBookingReference(result.booking.reference);
    setBookingSuccess("Your tickets have been booked successfully!");

await loadMyTickets(token);

  } catch (err) {
    setBookingError(err.message);
  } finally {
    setBookingLoading(false);
  }
}
async function handlePayment() {
  try {
    setBookingLoading(true);
    setBookingError("");
    setBookingSuccess("");

    const result = await payBooking(bookingReference, token);

    setBookingSuccess(
      `Payment successful! Your booking ${result.booking.reference} is confirmed.`
    );

    await loadMyTickets(token);

  } catch (err) {
    setBookingError(err.message);
  } finally {
    setBookingLoading(false);
  }
}

  function formatPrice(priceCents) {
    return new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency: "NGN",
      maximumFractionDigits: 0,
    }).format(priceCents / 100);
  }

  function formatDate(date) {
    return new Date(`${date}T00:00:00`).toLocaleDateString("en-NG", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  }

  return (
    <>
      <AppBar
      position="static"
      elevation={0}
      sx={{
      backgroundColor: "#123B6D",
      boxShadow: "0 3px 12px rgba(0,0,0,0.12)",
     }}
    >
        <Toolbar sx={{ py: 1, gap: 1 }}>
        <Typography
        variant="h5"
         sx={{
    flexGrow: 1,
    fontWeight: 800,
    letterSpacing: 0.5,
    }}
    >
    EventHub
    </Typography>

    <Button
  color="inherit"
  sx={{
    border: "1px solid rgba(255,255,255,0.7)",
    borderRadius: 2,
    px: 2.5,
    textTransform: "none",
    fontWeight: "bold",
    ml: 1,
  }}
  onClick={() => {
    setSignupError("");
    setSignupOpen(true);
  }}
>
  Sign Up
</Button>

        <Button
  color="inherit"
  sx={{ textTransform: "none", fontWeight: 600 }}
onClick={() =>
  document.getElementById("homepage-top")?.scrollIntoView({
    behavior: "smooth",
    block: "start",
  })
}>
  Home
</Button>

       <Button
  color="inherit"
  sx={{ textTransform: "none", fontWeight: 600 }}
  onClick={() =>
    document.getElementById("upcoming-events")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    })
  }
>
  Events
</Button>


    {currentUser?.role === "attendee" && (
     <Button
    color="inherit"
    onClick={() => loadMyTickets(token)}
  >
    My Bookings
  </Button>
)}

{currentUser?.role === "organizer" && (
  <Button
    color="inherit"
    onClick={() => {
      loadMyEvents(token);
      loadOrganizerBookings(token);

      document.getElementById("organizer-dashboard")?.scrollIntoView({
        behavior: "smooth",
      });
    }}
  >
    Organizer Dashboard
  </Button>
)}

{currentUser?.role === "staff" && (
  <Button
    color="inherit"
    onClick={() =>
      document.getElementById("staff-checkin")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
    }
  >
    Staff Check-in
  </Button>
)}

          <Button
  color="inherit"
  sx={{
    border: "1px solid rgba(255,255,255,0.7)",
    borderRadius: 2,
    px: 2.5,
    textTransform: "none",
    fontWeight: "bold",
    ml: 1,
  }}
  onClick={() => {
    setLoginError("");
    setLoginOpen(true);
  }}
>
  {currentUser ? currentUser.name : "Login"}
</Button>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg">
       <Box
  id="homepage-top"
  sx={{
    textAlign: "center",
    mt: 6,
    mb: 5,
    py: 7,
    px: 3,
    borderRadius: 4,
backgroundColor: "#E3EEFC",  }}
>
          <Typography
  variant="h2"
  fontWeight={800}
  gutterBottom
  sx={{
    color: "#123B6D",
    mb: 2,
    letterSpacing: -1,
  }}
>
  Discover Amazing Events
</Typography>

          <Typography
  variant="h6"
  sx={{
    color: "#52657D",
    maxWidth: 650,
    mx: "auto",
    lineHeight: 1.7,
  }}
>
  Find events, book tickets and enjoy unforgettable experiences.
</Typography>
        </Box>

<Typography
  id="upcoming-events"
  variant="h4"
  fontWeight="bold"
  sx={{ mb: 3 }}
>
  Upcoming Events
</Typography>


        {loading && (
          <Box sx={{ display: "flex", justifyContent: "center", my: 5 }}>
            <CircularProgress />
          </Box>
        )}

        {error && <Alert severity="error">{error}</Alert>}

        {!loading && !error && events.length === 0 && (
          <Alert severity="info">No events are currently available.</Alert>
        )}

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "repeat(2, 1fr)",
              md: "repeat(3, 1fr)",
            },
            gap: 3,
          }}
        >
        {events.map((event) => (
        <Card
        key={event.id}
        elevation={0}
         sx={{
    height: "100%",
    borderRadius: 3,
    border: "1px solid",
    borderColor: "divider",
    overflow: "hidden",
    transition: "all 0.3s ease",
    "&:hover": {
      transform: "translateY(-6px)",
      boxShadow: 6,
    },
  }}
>
            <CardContent sx={{ p: 3 }}>
                <Chip
                  label="Published"
                  color="success"
                  size="small"
                  sx={{ mb: 2 }}
                />




                <Typography
                 variant="h5"
                 fontWeight="bold"
                 gutterBottom
                 sx={{
                 mb: 2,
                 minHeight: 60,
                 lineHeight: 1.3,
                 }}
                >
                {event.title}
                </Typography>
                <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
                  <EventIcon color="action" sx={{ mr: 1 }} />

                  <Typography color="text.secondary">
                    {formatDate(event.date)}
                  </Typography>
                </Box>

                <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
                  <LocationOnIcon color="action" sx={{ mr: 1 }} />

                  <Typography color="text.secondary">
                    {event.venue}, {event.city}
                  </Typography>
                </Box>

                <Typography variant="h6" color="primary" fontWeight="bold">
                  From {formatPrice(event.cheapestPriceCents)}
                </Typography>

                <Typography variant="body2" color="text.secondary">
                  {event.totalAvailable} tickets available
                </Typography>
              </CardContent>

              <CardActions sx={{ p: 2, pt: 0 }}>
              <Button
                 variant="contained"
                 fullWidth
                 onClick={() => setSelectedEvent(event)}
                 sx={{
                 borderRadius: 2,
                 py: 1.2,
                 fontWeight: "bold",
                 textTransform: "none",
                 }}
                >
                 View Event
                </Button>
                </CardActions>
            </Card>
          ))}
        </Box>
        {currentUser?.role === "organizer" && (
  <Box
    id="organizer-dashboard"
    sx={{ mb: 5 }}
  >
    <Typography variant="h4" fontWeight="bold" sx={{ mb: 3 }}>
      Organizer Dashboard
    </Typography>

    <Typography color="text.secondary" sx={{ mb: 3 }}>
      Create and manage your events.
    </Typography>

    <Card sx={{ p: 3, mb: 4 }}>
      <Typography variant="h6" fontWeight="bold" sx={{ mb: 2 }}>
        Create New Event
      </Typography>

      <Box
        component="form"
        onSubmit={handleCreateEvent}
        sx={{ display: "grid", gap: 2 }}
      >
        <TextField
          label="Event Title"
          value={eventTitle}
          onChange={(e) => setEventTitle(e.target.value)}
          required
        />

        <TextField
          label="City"
          value={eventCity}
          onChange={(e) => setEventCity(e.target.value)}
          required
        />

        <TextField
          label="Venue"
          value={eventVenue}
          onChange={(e) => setEventVenue(e.target.value)}
          required
        />

        <TextField
          label="Event Date"
          type="date"
          value={eventDate}
          onChange={(e) => setEventDate(e.target.value)}
          InputLabelProps={{ shrink: true }}
          required
        />

        {organizerError && (
          <Alert severity="error">{organizerError}</Alert>
        )}

        <Button
          type="submit"
          variant="contained"
          disabled={organizerLoading}
        >
          Create Event
        </Button>
      </Box>
    </Card>

    <Typography variant="h5" fontWeight="bold" sx={{ mb: 2 }}>
      My Events
    </Typography>

    {organizerLoading && <CircularProgress />}

    {myEvents.map((event) => (
      <Card key={event.id} sx={{ p: 2, mb: 2 }}>
        <CardContent>
          <Typography variant="h6">{event.title}</Typography>
          <Typography>{event.city} — {event.venue}</Typography>
          <Typography>{event.date}</Typography>

          <Box sx={{ mt: 2 }}>
  <Typography variant="subtitle1" fontWeight="bold">
    Add Ticket Tier
  </Typography>

  <TextField
    label="Ticket Name"
    fullWidth
    margin="normal"
    value={tierName}
    onChange={(e) => setTierName(e.target.value)}
  />

  <TextField
    label="Ticket Price (₦)"
    type="number"
    fullWidth
    margin="normal"
    value={tierPrice}
    onChange={(e) => setTierPrice(e.target.value)}
  />

  <TextField
    label="Ticket Capacity"
    type="number"
    fullWidth
    margin="normal"
    value={tierCapacity}
    onChange={(e) => setTierCapacity(e.target.value)}
  />

  {tierError && (
    <Alert severity="error">{tierError}</Alert>
  )}

  <Button
    variant="contained"
    sx={{ mt: 2 }}
    disabled={tierLoading}
    onClick={() => handleAddTicketTier(event.id)}
  >
    {tierLoading ? "Adding..." : "Add Ticket Tier"}
  </Button>

{publishError && (
  <Alert severity="error" sx={{ mt: 2 }}>
    {publishError}
  </Alert>
)}

<Button
  variant="outlined"
  sx={{ mt: 2, ml: 1 }}
  disabled={publishLoading}
  onClick={() => handlePublishEvent(event.id)}
>
  {publishLoading ? "Publishing..." : "Publish Event"}
</Button>

</Box>
        </CardContent>
      </Card>
    ))}

    {!organizerLoading && myEvents.length === 0 && (
      <Alert severity="info">
        You have not created any events yet.
      </Alert>
    )}


  {/* Assign Staff to an Event */}
  <Card sx={{ p: 3, mt: 4, mb: 4 }}>
    <Typography variant="h6" fontWeight="bold" sx={{ mb: 2 }}>
      Assign Staff to an Event
    </Typography>

    <Typography color="text.secondary" sx={{ mb: 2 }}>
      Create a staff account and assign that person to one of your events.
    </Typography>

    <Box
      component="form"
      onSubmit={handleAssignStaff}
      sx={{ display: "grid", gap: 2 }}
    >
      <TextField
  select
  label="Select Event"
  value={staffEventId}
  onChange={(e) => setStaffEventId(e.target.value)}
  fullWidth
  required
>
  <MenuItem value="">
    Choose an event
  </MenuItem>

  {myEvents.map((event) => (
    <MenuItem key={event.id} value={event.id}>
      {event.title}
    </MenuItem>
  ))}
</TextField>
      <TextField
        label="Staff Full Name"
        value={staffName}
        onChange={(e) => setStaffName(e.target.value)}
        required
      />

      <TextField
        label="Staff Email"
        type="email"
        value={staffEmail}
        onChange={(e) => setStaffEmail(e.target.value)}
        required
      />

      <TextField
        label="Staff Password"
        type="password"
        value={staffPassword}
        onChange={(e) => setStaffPassword(e.target.value)}
        helperText="Use at least 8 characters."
        inputProps={{ minLength: 8 }}
        required
      />

      {staffError && (
        <Alert severity="error">{staffError}</Alert>
      )}

      {staffSuccess && (
        <Alert severity="success">{staffSuccess}</Alert>
      )}

      <Button
        type="submit"
        variant="contained"
        disabled={staffLoading || myEvents.length === 0}
      >
        {staffLoading ? "Assigning Staff..." : "Create and Assign Staff"}
      </Button>
    </Box>
  </Card>


  {/* Organizer Bookings */}
<Box sx={{ mt: 5 }}>
  <Typography variant="h5" fontWeight="bold" sx={{ mb: 2 }}>
    Event Bookings
  </Typography>

  {bookingsLoading && <CircularProgress />}

  {bookingsError && (
    <Alert severity="error">
      {bookingsError}
    </Alert>
  )}

  {organizerBookings.map((booking) => (
    <Card key={booking.id} sx={{ mb: 2 }}>
      <CardContent>
        <Typography variant="h6">
          {booking.event.name}
        </Typography>

        <Typography>
          Attendee: {booking.customerName}
        </Typography>

        <Typography>
          Booking Reference: {booking.reference}
        </Typography>

        <Typography>
          Ticket Type: {booking.tierName}
        </Typography>

        <Typography>
          Quantity: {booking.quantity}
        </Typography>

        <Typography>
          Total Amount: ₦{(booking.totalCents / 100).toLocaleString()}
        </Typography>

        <Typography>
          Booking Status: {booking.status}
        </Typography>

        <Typography>
          Payment Status: {booking.paymentStatus}
        </Typography>
      </CardContent>
    </Card>
  ))}

  {!bookingsLoading && !bookingsError && organizerBookings.length === 0 && (
    <Alert severity="info">
      No bookings have been made for your events yet.
    </Alert>
  )}
</Box>

  </Box>
)}


{currentUser?.role === "staff" && (
  <Box
    id="staff-checkin"
    sx={{ mb: 5 }}
  >
    <Typography variant="h4" fontWeight="bold" sx={{ mb: 3 }}>
      Staff Ticket Check-in
    </Typography>

    <Card sx={{ p: 3 }}>
      <Typography color="text.secondary" sx={{ mb: 2 }}>
        Enter or scan the signed QR ticket content to verify an attendee's ticket.
      </Typography>

      <Box
        component="form"
        onSubmit={handleCheckIn}
        sx={{ display: "grid", gap: 2 }}
      >
        <TextField
          label="QR Ticket Content"
          value={qrTicketInput}
          onChange={(e) => setQrTicketInput(e.target.value)}
          multiline
          minRows={3}
          fullWidth
          required
        />

        {checkInError && (
          <Alert severity="error">{checkInError}</Alert>
        )}

        {checkInSuccess && (
          <Alert severity="success">{checkInSuccess}</Alert>
        )}

        <Button
          type="submit"
          variant="contained"
          disabled={checkInLoading}
        >
          {checkInLoading ? "Checking Ticket..." : "Verify and Check In"}
        </Button>
      </Box>
    </Card>
  </Box>
)}

       
{currentUser?.role === "attendee" && (
  <Box sx={{ mb: 5 }}>
    <Typography variant="h4" fontWeight="bold" sx={{ mb: 3 }}>
      My Bookings
    </Typography>

    {ticketsLoading && <CircularProgress />}

    {ticketsError && (
      <Alert severity="error">{ticketsError}</Alert>
    )}

    {!ticketsLoading && !ticketsError && myTickets.length === 0 && (
      <Alert severity="info">
        You have not made any bookings yet.
      </Alert>
    )}

    <Box sx={{ display: "grid", gap: 2 }}>
      {myTickets.map((booking) => (
        <Card
       key={booking.id}
         elevation={0}
         sx={{
         borderRadius: 3,
        border: "1px solid",
        borderColor: "divider",
        overflow: "hidden",
        transition: "all 0.3s ease",
        "&:hover": {
        transform: "translateY(-6px)",
        boxShadow: 6,
    },
  }}
>
          <CardContent>
            <Typography variant="h6" fontWeight="bold">
              {booking.event.name}
            </Typography>

            <Typography color="text.secondary">
              {booking.tierName}
            </Typography>

            <Typography>
              Tickets: {booking.quantity}
            </Typography>

            <Typography>
              Total: {formatPrice(booking.totalCents)}
            </Typography>

            <Typography>
              Booking reference: {booking.reference}
            </Typography>

            <Typography>
              Date: {formatDate(booking.event.date)}
            </Typography>

            <Typography>
              Venue: {booking.event.venue}, {booking.event.city}
            </Typography>

            <Chip
              label={booking.status}
              color={booking.status === "CONFIRMED" ? "success" : "warning"}
              sx={{ mt: 2, mr: 1 }}
            />

            <Chip
              label={booking.paymentStatus}
              color={booking.paymentStatus === "PAID" ? "success" : "warning"}
              sx={{ mt: 2 }}
            />
                        {booking.qrTickets?.length > 0 && (
              <Box sx={{ mt: 3 }}>
                <Typography variant="h6" fontWeight="bold" sx={{ mb: 2 }}>
                  Your Ticket QR Codes
                </Typography>

                <Box
                  sx={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: 3,
                  }}
                >
                  {booking.qrTickets.map((ticket) => (
                    <Box
                      key={ticket.ticketNumber}
                      sx={{
                        p: 2,
                        border: "1px solid",
                        borderColor: "divider",
                        borderRadius: 2,
                        textAlign: "center",
                      }}
                    >
                      <Typography fontWeight="bold" sx={{ mb: 1 }}>
                        Ticket {ticket.ticketNumber}
                      </Typography>

                      <QRCodeSVG
                        value={ticket.qrTicket}
                        size={180}
                        level="M"
                        includeMargin
                      />
                    </Box>
                  ))}
                </Box>
              </Box>
            )}

          </CardContent>
        </Card>
      ))}
    </Box>
  </Box>
)}

      </Container>

            <Dialog
        open={Boolean(selectedEvent)}
        onClose={() => setSelectedEvent(null)}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle>
          {selectedEvent?.title}
        </DialogTitle>

        <DialogContent dividers>
          <Typography gutterBottom>
            Date: {selectedEvent?.date}
          </Typography>

          <Typography gutterBottom>
            Venue: {selectedEvent?.venue}
          </Typography>

          <Typography gutterBottom>
            City: {selectedEvent?.city}
          </Typography>

          <Typography gutterBottom>
            Ticket price: {formatPrice(selectedEvent?.cheapestPriceCents ?? 0)}
          </Typography>

          <Typography>
            Available tickets: {selectedEvent?.totalAvailable}
          </Typography>

          <Typography variant="h6" sx={{ mt: 3, mb: 2 }}>
  Select Ticket Type
</Typography>

{selectedEvent?.tiers?.map((tier) => (
  <Card
    key={tier.id}
    variant="outlined"
    sx={{ mb: 2 }}
  >
    <CardContent sx={{ p: 3 }}>
      <Typography variant="h6">
        {tier.name}
      </Typography>

      <Typography color="primary" fontWeight="bold">
        {formatPrice(tier.priceCents)}
      </Typography>

      <Typography variant="body2" color="text.secondary">
        {tier.available} tickets available
      </Typography>

      <Button
        variant={
          selectedTier?.id === tier.id
            ? "contained"
            : "outlined"
        }
        sx={{ mt: 2 }}
        onClick={() => {
          setSelectedTier(tier);
          setQuantity(1);
        }}
      >
        {selectedTier?.id === tier.id
          ? "Selected"
          : "Select Ticket"}
      </Button>

      {selectedTier?.id === tier.id && (
  <Box
    sx={{
      display: "flex",
      alignItems: "center",
      gap: 2,
      mt: 2,
    }}
  >
    <Button
      variant="outlined"
      disabled={quantity <= 1}
      onClick={() => setQuantity(quantity - 1)}
    >
      -
    </Button>

    <Typography fontWeight="bold">
      {quantity}
    </Typography>

    <Button
      variant="outlined"
      disabled={quantity >= tier.available}
      onClick={() => setQuantity(quantity + 1)}
    >
      +
    </Button>
  </Box>
)}

{selectedTier?.id === tier.id && (
  <Typography
    variant="h6"
    color="primary"
    fontWeight="bold"
    sx={{ mt: 2 }}
  >
    Total: {formatPrice(selectedTier.priceCents * quantity)}
  </Typography>
)}

    </CardContent>
  </Card>
))}
        </DialogContent>

        {bookingError && (
  <Alert severity="error" sx={{ mx: 3, mb: 2 }}>
    {bookingError}
  </Alert>
)}

{bookingSuccess && (
  <Alert severity="success" sx={{ mx: 3, mb: 2 }}>
    {bookingSuccess}
  </Alert>
)}

<DialogActions>
  <Button
    onClick={() => setSelectedEvent(null)}
  >
    Close
  </Button>

  {bookingReference && (
  <Button
    variant="contained"
    color="success"
    disabled={bookingLoading}
    onClick={handlePayment}
  >
    {bookingLoading ? "Processing Payment..." : "Pay Now"}
  </Button>
)}

  <Button
    variant="contained"
    disabled={
      bookingLoading ||
      !selectedTier ||
      quantity > (selectedTier?.available ?? 0)
    }
    onClick={handleBooking}
  >
    {bookingLoading ? "Booking..." : "Book Tickets"}
  </Button>
</DialogActions>
            </Dialog>

      <Dialog
        open={loginOpen}
        onClose={() => setLoginOpen(false)}
        fullWidth
        maxWidth="xs"
      >
        <DialogTitle
  sx={{
    backgroundColor: "#123B6D",
    color: "#FFFFFF",
    fontWeight: 800,
    py: 2.5,
    textAlign: "center",
    fontSize: "1.4rem",
  }}
>
  Welcome Back!
</DialogTitle>

        <DialogContent sx={{ px: 3, py: 3 }}>
          {loginError && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {loginError}
            </Alert>
          )}

          <Box sx={{ mt: 1 }}>
            <Typography>Email Address</Typography>

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              style={{
  width: "100%",
  padding: "14px",
  marginBottom: "20px",
  border: "1px solid #CBD5E1",
  borderRadius: "8px",
  boxSizing: "border-box",
  fontSize: "15px",
  outlineColor: "#123B6D",
}}
            />

            <Typography>Password</Typography>

<input
  type="password"
  value={password}
  onChange={(e) => setPassword(e.target.value)}
  placeholder="Enter your password"
  style={{
    width: "100%",
    padding: "14px",
    border: "1px solid #CBD5E1",
    borderRadius: "8px",
    boxSizing: "border-box",
    fontSize: "15px",
    outlineColor: "#123B6D",
  }}
/>
          </Box>
        </DialogContent>

        <DialogActions>
          <Button
  onClick={() => setLoginOpen(false)}
  sx={{
    color: "#52657D",
    fontWeight: 600,
    textTransform: "none",
    borderRadius: 2,
    px: 2.5,
  }}
>
  Cancel
</Button>

          <Button
  variant="contained"
  onClick={handleLogin}
  sx={{
    backgroundColor: "#123B6D",
    color: "#FFFFFF",
    fontWeight: 700,
    textTransform: "none",
    borderRadius: 2,
    px: 3,
    py: 1,
    boxShadow: "none",
    "&:hover": {
      backgroundColor: "#0B2A50",
      boxShadow: 2,
    },
  }}
>
  Login
</Button>
        </DialogActions>
      </Dialog>

           <Dialog
        open={signupOpen}
        onClose={() => setSignupOpen(false)}
        fullWidth
        maxWidth="xs"
      >
        <DialogTitle
          sx={{
            backgroundColor: "#123B6D",
            color: "#FFFFFF",
            fontWeight: 800,
            py: 2.5,
            textAlign: "center",
            fontSize: "1.4rem",
          }}
        >
          Create Your Account
        </DialogTitle>

        <DialogContent sx={{ px: 3, py: 3 }}>
          {signupError && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {signupError}
            </Alert>
          )}

          <Box sx={{ mt: 1 }}>
            <Typography>Full Name</Typography>
            <input
              type="text"
              value={signupName}
              onChange={(e) => setSignupName(e.target.value)}
              placeholder="Enter your full name"
              style={{
                width: "100%",
                padding: "14px",
                marginBottom: "20px",
                border: "1px solid #CBD5E1",
                borderRadius: "8px",
                boxSizing: "border-box",
                fontSize: "15px",
              }}
            />

            <Typography>Email Address</Typography>
            <input
              type="email"
              value={signupEmail}
              onChange={(e) => setSignupEmail(e.target.value)}
              placeholder="Enter your email"
              style={{
                width: "100%",
                padding: "14px",
                marginBottom: "20px",
                border: "1px solid #CBD5E1",
                borderRadius: "8px",
                boxSizing: "border-box",
                fontSize: "15px",
              }}
            />

            <Typography>Password</Typography>
            <input
              type="password"
              value={signupPassword}
              onChange={(e) => setSignupPassword(e.target.value)}
              placeholder="At least 8 characters"
              style={{
                width: "100%",
                padding: "14px",
                marginBottom: "20px",
                border: "1px solid #CBD5E1",
                borderRadius: "8px",
                boxSizing: "border-box",
                fontSize: "15px",
              }}
            />

            <Typography>Account Type</Typography>
            <select
              value={signupRole}
              onChange={(e) => setSignupRole(e.target.value)}
              style={{
                width: "100%",
                padding: "14px",
                marginTop: "8px",
                border: "1px solid #CBD5E1",
                borderRadius: "8px",
                boxSizing: "border-box",
                fontSize: "15px",
                backgroundColor: "#FFFFFF",
              }}
            >
              <option value="attendee">Attendee</option>
              <option value="organizer">Organizer</option>
            </select>
          </Box>
        </DialogContent>

        <DialogActions sx={{ px: 3, pb: 3 }}>
          <Button
            onClick={() => setSignupOpen(false)}
            sx={{
              color: "#52657D",
              fontWeight: 600,
              textTransform: "none",
            }}
          >
            Cancel
          </Button>

          <Button
            variant="contained"
            onClick={handleSignup}
            disabled={signupLoading}
            sx={{
              backgroundColor: "#123B6D",
              fontWeight: 700,
              textTransform: "none",
              "&:hover": {
                backgroundColor: "#0B2A50",
              },
            }}
          >
            {signupLoading ? "Creating Account..." : "Sign Up"}
          </Button>
        </DialogActions>
      </Dialog> 
    </>

  );
}


export default App;

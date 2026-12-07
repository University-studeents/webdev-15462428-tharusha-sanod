const form = document.querySelector("#booking-form");
const activity = document.querySelector("#activity");
const fullName = document.querySelector("#full-name");
const message = document.querySelector("#booking-message");

// Match the event in the Book Now link to an activity in the dropdown.
const eventFromLink = new URLSearchParams(window.location.search).get("event");

if (Array.from(activity.options).some(option => option.value === eventFromLink)) {
  activity.value = eventFromLink;
}

form.addEventListener("input", () => {
  fullName.setCustomValidity("");
  message.textContent = "";
});

form.addEventListener("submit", event => {
  event.preventDefault();

  const name = fullName.value.trim();

  if (!name) {
    fullName.setCustomValidity("Please enter your full name.");
    fullName.reportValidity();
    return;
  }

  const activityName = activity.selectedOptions[0].textContent;
  message.textContent = `Thanks, ${name}. Your demo booking for ${activityName} is confirmed.`;
});

form.querySelector("button").disabled = false;
const bookingDate = document.querySelector("#booking-date");

// Match each activity to its scheduled date.
const eventDates = {
  "wellbeing-walk": "2027-01-09",
  "coffee-morning": "2027-01-23",
  "gentle-yoga": "2027-02-06",
  "digital-skills": "2027-02-09",
  "family-crafts": "2027-02-13",
  "budget-cooking": "2027-02-20",
  "community-gardening": "2027-03-06",
  "seated-exercise": "2027-03-20"
};

function setCalendarDate() {
  bookingDate.value = eventDates[activity.value] || "";
  bookingDate.setCustomValidity("");
}

activity.addEventListener("change", setCalendarDate);

bookingDate.addEventListener("change", () => {
  const matchingEvent = Object.keys(eventDates).find(
    eventId => eventDates[eventId] === bookingDate.value
  );

  activity.value = matchingEvent || "";
  bookingDate.setCustomValidity(
    bookingDate.value && !matchingEvent
      ? "There is no event on this date. Please choose another date."
      : ""
  );
});

// Fill the date when visitors arrive through a Book Now button.
setCalendarDate();
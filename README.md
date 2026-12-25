# Doctor Appointment Booking

Find a doctor by specialty or name, save favourites and book an appointment. Built with Next.js 14 and TypeScript.

**[Open the live demo](https://booking-doctor-appointment.vercel.app/)**

![Home page of the booking app](docs/screenshot.webp)

## What it does

- Browse doctors in six specialties: dentist, cardiologist, orthopedic, neurologist, otology and general.
- Search and filter, with pages of results.
- Save favourite doctors. They are still there after a refresh.
- Book with a validated form: patient details, a date and a time slot.
- See your appointments and delete them.

## How it is built

| Part | Where |
|---|---|
| Pages: search, doctor details, appointments | `app/(routes)` |
| Favourites | `app/_context/MenuFavoriteContext.tsx` |
| Saving to the browser without hydration errors | `app/_components/hooks/useLocalStorage.ts` |

Also used: Tailwind CSS, Radix UI, Framer Motion, Embla Carousel and date-fns.

## Run it

```bash
npm install
npm run dev
```

Then open `http://localhost:3000`.

## Limits

- This is a frontend project: doctors are sample data, and appointments are saved in your browser only.
- The date picker accepts past dates.

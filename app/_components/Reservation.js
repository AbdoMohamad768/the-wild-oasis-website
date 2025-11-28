import LoginMessage from "@/app/_components/LoginMessage";
import { auth } from "../_lib/auth";
import { getBookedDatesByCabinID, getSettings } from "../_lib/data-service";
import DateSelector from "./DateSelector";
import ReservationForm from "./ReservationForm";

async function Reservation({ cabin }) {
  // unstable_noStore();

  const [settings, bookedDates] = await Promise.all([
    getSettings(),
    getBookedDatesByCabinID(cabin.id),
  ]);
  const session = await auth();

  return (
    <div className="grid grid-cols-2 border border-primary-800 min-h-[400px">
      <DateSelector
        settings={settings}
        bookedDates={bookedDates}
        cabin={cabin}
      />
      {session?.user ? (
        <ReservationForm cabin={cabin} user={session.user} />
      ) : (
        <LoginMessage />
      )}
    </div>
  );
}

export default Reservation;

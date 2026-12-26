import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getBookingStats } from "../../features/booking/bookingSlice";
import ServiceDistribution from "../../components/Manager/ServiceDistribution";
import RecentBookings from "../../components/Manager/RecentBookings";

const ManagerDashboard = () => {
  const dispatch = useDispatch();
  const { bookingStats, isLoading, isError, message } = useSelector((state) => state.booking);

  useEffect(() => {
    dispatch(getBookingStats());
  }, [dispatch]);

  const statuses = bookingStats?.bookingsByStatus || [];
  const countFor = (status) => statuses.find((item) => item._id === status)?.count || 0;
  const cards = [
    { label: "All booking requests", value: bookingStats?.totalBookings || 0 },
    { label: "New requests", value: countFor("pending") },
    { label: "Assigned jobs", value: countFor("assigned") },
    { label: "Jobs in progress", value: countFor("in_progress") },
    { label: "Completed jobs", value: countFor("completed") },
    { label: "Cancelled requests", value: countFor("cancelled") },
  ];

  return (
    <main className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-6">
        <header className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Booking Operations</h1>
            <p className="mt-1 text-sm text-gray-600">Track customer requests, scheduling and completed cleaning jobs.</p>
          </div>
          <button type="button" onClick={() => dispatch(getBookingStats())} className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50">Refresh</button>
        </header>
        {isLoading ? <p className="py-10 text-center text-gray-600">Loading booking data…</p> : null}
        {isError ? <p role="alert" className="rounded-lg bg-red-50 p-4 text-sm text-red-700">{message || "Unable to load booking statistics."}</p> : null}
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {cards.map((card) => (
            <article key={card.label} className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
              <p className="text-sm text-gray-600">{card.label}</p>
              <p className="mt-2 text-3xl font-semibold text-gray-900">{card.value}</p>
            </article>
          ))}
        </section>
        <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <h2 className="mb-4 text-lg font-semibold text-gray-900">Requested services</h2>
            <ServiceDistribution data={bookingStats?.bookingsByService || []} />
          </div>
          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <h2 className="mb-4 text-lg font-semibold text-gray-900">Customer feedback</h2>
            <p className="text-3xl font-semibold text-gray-900">{Number(bookingStats?.averageRating || 0).toFixed(1)} / 5</p>
            <p className="mt-1 text-sm text-gray-600">Based on {bookingStats?.totalRatings || 0} submitted ratings.</p>
            <h3 className="mt-6 text-sm font-semibold text-gray-800">Monthly activity</h3>
            <p className="mt-1 text-2xl font-semibold text-gray-900">{bookingStats?.monthlyBookings || 0} requests</p>
            <p className="text-sm text-gray-600">{bookingStats?.completedMonthly || 0} completed this month.</p>
          </div>
        </section>
        <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <h2 className="mb-4 text-lg font-semibold text-gray-900">Recent bookings</h2>
          <RecentBookings />
        </section>
      </div>
    </main>
  );
};

export default ManagerDashboard;

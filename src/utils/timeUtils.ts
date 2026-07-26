import { OperatingHours } from '../data/clinicData';

/**
 * Utility to check if clinic is currently open based on IST (UTC+5:30)
 */
export function getClinicStatus(operatingHours: OperatingHours[]): {
  isOpen: boolean;
  statusText: string;
  subText: string;
} {
  try {
    // Convert current time to IST
    const now = new Date();
    const utcTime = now.getTime() + (now.getTimezoneOffset() * 60000);
    const istTime = new Date(utcTime + (3600000 * 5.5));

    const day = istTime.getDay(); // 0 = Sunday, 1 = Monday, ..., 6 = Saturday
    const hour = istTime.getHours();
    const minutes = istTime.getMinutes();
    const currentMinutes = hour * 60 + minutes;

    // Standard hours check
    if (day === 0) {
      // Sunday: 11:00 AM (660 mins) to 2:00 PM (840 mins)
      if (currentMinutes >= 660 && currentMinutes < 840) {
        return {
          isOpen: true,
          statusText: "Open Now",
          subText: "Sunday Clinic Hours (11:00 AM - 02:00 PM)"
        };
      } else {
        return {
          isOpen: false,
          statusText: "Closed Now",
          subText: "Opens Monday at 10:00 AM"
        };
      }
    } else {
      // Mon - Sat: Morning session 10:00 AM - 1:30 PM (600 - 810 mins), Evening session 4:30 PM - 8:00 PM (990 - 1200 mins)
      const morningStart = 600;  // 10:00 AM
      const morningEnd = 810;    // 01:30 PM
      const eveningStart = 990;  // 04:30 PM
      const eveningEnd = 1200;   // 08:00 PM

      if (currentMinutes >= morningStart && currentMinutes < morningEnd) {
        return {
          isOpen: true,
          statusText: "Open Now",
          subText: "Morning Session (Closes at 01:30 PM)"
        };
      } else if (currentMinutes >= morningEnd && currentMinutes < eveningStart) {
        return {
          isOpen: false,
          statusText: "Mid-day Break",
          subText: "Evening Session Opens at 04:30 PM"
        };
      } else if (currentMinutes >= eveningStart && currentMinutes < eveningEnd) {
        return {
          isOpen: true,
          statusText: "Open Now",
          subText: "Evening Session (Closes at 08:00 PM)"
        };
      } else {
        return {
          isOpen: false,
          statusText: "Closed Now",
          subText: "Opens Tomorrow at 10:00 AM"
        };
      }
    }
  } catch (e) {
    return {
      isOpen: true,
      statusText: "Open Today",
      subText: "10:00 AM - 08:00 PM"
    };
  }
}

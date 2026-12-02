import { Linking, Alert } from "react-native";

const manualLibrary = {
  "yamaha-yzfr7-2025":
    "https://www.manualslib.com/manual/4675650/Yamaha-R7-2025.html",

  "yamaha-yzfr7-2024":
    "https://www.manualslib.com/manual/3369345/Yamaha-R7-2024.html",
};

export function getOwnersManual(make, model, year) {
  const normalizedMake = make.trim().toLowerCase();

  const normalizedModel = model.toLowerCase().replace(/[^a-z0-9]/g, "");

  const key = `${normalizedMake}-${normalizedModel}-${year}`;

  return manualLibrary[key] || null;
}

export async function findOwnersManual(make, model, year) {
  const manualUrl = getOwnersManual(make, model, year);

  if (!manualUrl) {
    Alert.alert(
      "Manual unavailable",
      "An owner’s manual for this motorcycle is not available yet.",
    );
    return;
  }

  try {
    await Linking.openURL(manualUrl);
  } catch {
    Alert.alert("Error", "Unable to open the owner’s manual.");
  }
}

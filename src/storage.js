import AsyncStorage from "@react-native-async-storage/async-storage";

const STORAGE_KEY = "@moto-maintain/data-v1";

export const EMPTY_DATA = {
  profile: {
    nickname: "My Motorcycle",
    year: "",
    make: "",
    model: "",
    currentMileage: 0,
    licensePlate: "",
    purchaseDate: "",
    photoUri: "",
  },
  records: [],
  reminders: [],
};

export async function loadAppData() {
  const raw = await AsyncStorage.getItem(STORAGE_KEY);

  if (!raw) return EMPTY_DATA;

  try {
    const parsed = JSON.parse(raw);

    return {
      profile: {
        ...EMPTY_DATA.profile,
        ...(parsed.profile ?? {}),
      },
      records: Array.isArray(parsed.records) ? parsed.records : [],
      reminders: Array.isArray(parsed.reminders) ? parsed.reminders : [],
    };
  } catch {
    return EMPTY_DATA;
  }
}

export async function saveAppData(data) {
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export async function clearAppData() {
  await AsyncStorage.removeItem(STORAGE_KEY);
}

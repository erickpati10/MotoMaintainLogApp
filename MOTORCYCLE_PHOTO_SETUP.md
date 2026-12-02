# MotoMaintain v1.4 — Motorcycle Photos

This update lets a user:

- Choose a motorcycle photo from the phone's photo library
- Take a new motorcycle photo with the camera
- Crop the photo to a wide dashboard format
- Remove or replace the photo
- See the saved photo on the dashboard

## Required Expo packages

Run from the MotoMaintain project folder:

```bash
npx expo install expo-image-picker expo-file-system
```

Both packages are supported in Expo Go for Expo SDK 54.

## Store-build permission configuration

Before creating an App Store or Google Play build, add this plugin inside the `expo` object in `app.json`:

```json
"plugins": [
  [
    "expo-image-picker",
    {
      "photosPermission": "Allow MotoMaintain to select a photo of your motorcycle.",
      "cameraPermission": "Allow MotoMaintain to take a photo of your motorcycle.",
      "microphonePermission": false
    }
  ]
]
```

Do not replace existing bundle identifiers when adding this setting.

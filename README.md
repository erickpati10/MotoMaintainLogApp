# Moto Maintain Log

## Overview

As a software developer, I wanted to improve my mobile application development skills by learning how to use React Native and Expo with JavaScript.

Moto Maintain Log is a mobile application designed to help motorcycle owners keep track of maintenance, mileage, service costs, and upcoming services. This project builds on the Motorcycle Maintenance Log website I previously developed and an earlier mobile prototype.

Users can create a motorcycle profile, upload a motorcycle photo, add maintenance records, view maintenance history, and edit or delete existing records. They can also schedule future maintenance based on mileage, date, or both. The application displays upcoming and overdue maintenance and saves information locally on the phone.

I also integrated the NHTSA API to help users find motorcycle models based on the make and year. The app provides access to owner's manuals for supported motorcycles.

My purpose for creating this application was to gain experience with mobile development, API integration, data storage, and reusable components while building something useful for motorcycle owners like myself.

[Software Demo Video] https://youtu.be/vl5mUaf2s5Q

## Development Environment

I used the following tools to develop and test this application:

- Visual Studio Code
- Node.js and npm
- Expo SDK 58
- Expo Go
- Git and GitHub
- MacBook Pro
- iPhone

The application was developed using JavaScript and React Native. I used the following libraries and technologies:

- React Native for the mobile user interface.
- Expo for mobile development and testing.
- AsyncStorage for persistent local data storage.
- Expo Image Picker for motorcycle photos.
- Expo File System for local file management.
- NHTSA Vehicle API for retrieving motorcycle models.
- Fetch API for making HTTP requests.

During development, I converted an earlier TypeScript prototype to JavaScript, upgraded Expo, improved the mobile interface, and added independent maintenance scheduling.

I used ChatGPT to help with the initial UI mockup, code conversion, troubleshooting, and implementation guidance.

## Application Features

- Motorcycle profile and photo.
- Current mileage tracking.
- Maintenance and repair records.
- Service dates, mileage, costs, shops, and notes.
- Maintenance history and search.
- Editing and deleting maintenance records.
- Independent maintenance scheduling.
- Upcoming and overdue maintenance tracking.
- Total maintenance spending.
- Motorcycle model lookup through an API.
- Owner's manual access for supported motorcycles.
- Persistent local storage.

## How to Run the Application

### 1. Clone the repository

Clone this repository and open the MotoMaintainLog folder in Visual Studio Code.

### 2. Install dependencies

Make sure Node.js and npm are installed.

Run:

```bash
npm install
```

### 3. Start the application

```bash
npx expo start
```

### 4. Open the application on your phone

- Install Expo Go.
- Connect your phone and computer to the same Wi-Fi network.
- Scan the QR code displayed in the terminal.
- Open the application in Expo Go.

### 5. Set up your motorcycle

- Open the motorcycle profile.
- Enter the make, model, year, and current mileage.
- Add a motorcycle photo if desired.
- Save the motorcycle information.
- Add maintenance records or schedule future maintenance.

## Project Structure

```text
MotoMaintainLog/
├── App.js
├── app.json
├── index.js
├── package.json
├── assets/
└── src/
    ├── components/
    ├── screens/
    │   ├── AddScreen.js
    │   ├── DashboardScreen.js
    │   ├── HistoryScreen.js
    │   ├── ProfileScreen.js
    │   ├── RemindersScreen.js
    │   └── ScheduleScreen.js
    ├── services/
    │   ├── motorcycleApi.js
    │   └── manualService.js
    ├── photoStorage.js
    ├── storage.js
    ├── styles.js
    ├── theme.js
    └── utils.js
```

## Useful Websites

- [React Native Documentation](https://reactnative.dev/docs/getting-started)
- [Expo Documentation](https://docs.expo.dev/)
- [AsyncStorage Documentation](https://react-native-async-storage.github.io/async-storage/)
- [NHTSA Vehicle API](https://vpic.nhtsa.dot.gov/api/)
- [JavaScript Documentation](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
- [GitHub Documentation](https://docs.github.com/)
- [ChatGPT](https://chatgpt.com/)

## Future Work

- Add support for multiple motorcycles.
- Allow users to attach receipts to maintenance records.
- Add automatic maintenance notifications.
- Improve owner's manual availability for different motorcycle makes and models.
- Implement cloud backup and user accounts.
- Allow users to export maintenance history as PDF or CSV.
- Collect feedback from motorcycle owners and improve the user experience.
- Prepare the application for publication on the App Store and Google Play.

## Current Limitations

The application currently supports one motorcycle and stores information locally on the device using AsyncStorage. Cloud backup and automatic phone notifications are not yet implemented. Owner's manuals are available only for supported motorcycles.

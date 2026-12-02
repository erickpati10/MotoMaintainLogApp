# MotoMaintain v1.3 — Mockup UI

This update changes the real Expo application to follow the approved dark dashboard mockup while preserving the existing local-storage key and maintenance data.

## Included

- Dark MotoMaintain brand header and red add button
- Motorcycle profile card with KTM Duke 390 image
- Dynamic upcoming, overdue, and total-record overview cards
- Dynamic next-maintenance progress card
- Grouped recent-maintenance list
- Four-tab navigation: Home, Maintenance, Reminders, Settings
- New reminders screen
- License-plate field in motorcycle settings
- Dark maintenance forms, history cards, and edit modal
- Responsive horizontal overview cards for smaller iPhones

## No dependency changes

The update does not include or change `package.json`, `package-lock.json`, `node_modules`, Expo SDK, or EAS configuration.

## Apply the update

From the existing MotoMaintain project folder:

```bash
unzip -o ~/Downloads/MotoMaintain-v1.3-Mockup-UI.zip -d .
```

Then run:

```bash
npm start
npx expo-doctor
npx expo start --clear --lan --go
```

## Test

1. Open Settings and save the motorcycle year, make, model, mileage, and license plate.
2. Add a service record with next-due mileage.
3. Confirm Home updates the overview counts and progress card.
4. Confirm the record appears under Maintenance.
5. Confirm the reminder appears under Reminders.
6. Close and reopen Expo Go and verify the data remains.

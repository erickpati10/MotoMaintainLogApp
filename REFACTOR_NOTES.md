# MotoMaintain v1.2 — App Structure

## What changed

- Reduced `App.js` from more than 1,200 lines to the app-state controller.
- Moved each full screen into `src/screens`.
- Moved reusable fields, buttons, forms, titles, empty states, and navigation into `src/components`.
- Moved shared styles into `src/styles.js`.
- Kept the existing AsyncStorage key and data types, so existing motorcycle and maintenance data should remain available.
- Added no new packages and changed no Expo configuration.

## Required test after applying

1. Run `npm start`.
2. Run `npx expo-doctor`.
3. Start the app with `npx expo start --clear --lan`.
4. Confirm the motorcycle profile still loads.
5. Add a maintenance record.
6. Edit the record.
7. Delete the record.
8. Close and reopen the app and confirm saved data remains.

## Next build milestone

After this refactor is tested and committed, build the functional production dashboard using saved motorcycle data and real maintenance calculations. Do not add cloud accounts or store submission configuration before this branch is verified.

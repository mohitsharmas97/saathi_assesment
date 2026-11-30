# Saathi – Ask Kundali (working interactive demo)

## Requirements
- Node.js LTS
- npm
- Expo Go on an Android phone (optional)

## Run on Windows PowerShell
1. Extract this ZIP.
2. Open the extracted `saathi-ask-card-working` folder in VS Code.
3. Open Terminal > New Terminal.
4. Run:

```powershell
npm install
npx expo install --fix
npx expo start -c
```

5. Scan the QR code with Expo Go, or press `w` for web.

## Working interactions
- Why this insight? expands/collapses three reasons.
- Each Add button independently toggles to Added and back.
- Follow-up chip fills the question input.
- Ask validates empty input and shows local-demo feedback.
- Read expands/collapses the verse meaning.
- View detailed answer expands/collapses details.
- Share opens the device share sheet.
- Copy copies sample answer text to clipboard.
- Save toggles bookmark state.
- Useful? toggles feedback state.
- History and wallet show/hide local demo panels.
- Bottom navigation tabs respond and show selected state.

## Important scope
This is a front-end demonstration using local sample content. It does not connect to a Kundali API, backend, database, authentication, or real astrology calculations. The Ask action displays local demo feedback; it does not generate a new reading.

## If install/network fails
Try `npm ping`, then retry `npm install`. Do not run `npm audit fix --force`.
#

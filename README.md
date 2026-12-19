# TubeNotes

Your videos. Your notes. Your knowledge.

TubeNotes is a lightweight Chrome extension for taking timestamped notes alongside YouTube videos using Chrome's side panel.

## Features
- Capture the current playback timestamp with each note.
- Jump back to a saved moment.
- Edit, delete and search notes across videos.
- Export the selected library view as Markdown or plain text.
- Print or save as PDF using the browser print dialog.
- Light and dark themes; local storage without an account or API key.

## Install
1. Download this repository using Code → Download ZIP and extract it.
2. Open chrome://extensions in desktop Chrome (version 116 or later).
3. Enable Developer mode and choose Load unpacked.
4. Select the extracted folder containing manifest.json.
5. Open a YouTube video and click the TubeNotes toolbar icon.

## Privacy
Notes and video metadata are stored in chrome.storage.local on your device. No analytics, external API or server is used. Removing the extension may remove your notes; export important notes first.

## Testing checklist
- Load the unpacked extension and open a YouTube watch page.
- Add notes at different timestamps; click a timestamp to seek.
- Navigate to another video and verify notes remain separated.
- Edit, delete, search and export notes; restart Chrome and check persistence.
- Check light/dark mode and the all-video library.
- Test the print dialog on your Chrome version.

Browser integration testing is pending. This is an initial release candidate, not a Chrome Web Store listing.

## License
MIT © 2026 Avishith PM. Not affiliated with YouTube or Google.

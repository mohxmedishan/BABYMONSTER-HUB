# Monstiez Hub

A personal BABYMONSTER fan library you can use as a website or install on your phone.

- **Members:** profiles, favorites, notes and optional photos
- **Music:** discography tracker with listened status, favorite track and notes
- **Gallery:** pictures added by link (nothing stored on your phone) or uploaded into the app
- **Links:** a library of videos, performances and articles, sorted by category
- **Ideas:** a brainstorm list, plus backup and restore

Everything you save stays in your own browser (IndexedDB). There is no server and no account.

## Put it online with GitHub Pages (free)

1. Upload all files in this folder to the root of your repository.
2. In the repository, open **Settings > Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, pick `main` and the `/ (root)` folder, then save.
4. After a minute your site is live at `https://<your-username>.github.io/<repo-name>/`.

## Install it on your phone

Open the site in Chrome on Android, then use the menu and choose **Install app** or **Add to Home screen**. It also works offline after the first visit.

## Make an APK (optional)

1. Open [pwabuilder.com](https://www.pwabuilder.com) and enter your GitHub Pages address.
2. Follow its steps for Android. It may ask for a 512 x 512 PNG icon. Export one from `icon.svg`.
3. Download the package and install the APK.

## Pictures

- **Add by link:** paste the address of an image on the web. It shows in the gallery but is not saved on your phone. If the website removes the image, it disappears here too.
- **Add pictures:** uploads are shrunk and stored inside the app, not in your phone gallery.

## Backup

Use **Ideas > Backup > Export backup** now and then. The file keeps your notes, links, ideas and picture links. Pictures uploaded from your phone are not part of it, and clearing site data in your browser removes them.

## Files

| File | What it does |
| --- | --- |
| `index.html` | The page |
| `styles.css` | Look and layout |
| `app.js` | All the app logic and the member and release data |
| `manifest.webmanifest` | Lets the site install as an app |
| `sw.js` | Offline cache. Change `CACHE` inside it when you update the files |
| `icon.svg` | App icon |

Member and release facts come from news and fan wikis. Edit the `MEMBERS` and `RELEASES` lists at the top of `app.js` to correct or add to them.


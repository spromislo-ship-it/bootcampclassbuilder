# Bootcamp Class Builder

A static 16-station bootcamp class generator built for Vercel.

## Deploy To Vercel

### Option 1: GitHub Import

1. Upload these files to a GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new).
3. Import the GitHub repository.
4. Use these settings:
   - Framework Preset: Other
   - Build Command: leave blank
   - Output Directory: `.`
   - Install Command: leave blank
5. Deploy.

### Option 2: Vercel CLI

From this project folder, run:

```sh
npx vercel
```

For the live production URL, run:

```sh
npx vercel --prod
```

The app is plain HTML, CSS, and JavaScript, so it does not need a server or database.

## Files

- `index.html` is the app screen.
- `styles.css` controls the layout and print view.
- `script.js` contains the class generator and equipment rules.
- `vercel.json` tells Vercel to serve the static files from this folder.

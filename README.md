# Video Pocket PWA

An iPhone-friendly app for previewing and saving direct video-file links you own or have permission to download.

## Put it on GitHub Pages

1. Create a new public repository on GitHub.
2. Upload **all files and folders from this package** to the top level of the repository. `index.html` must be at the top level.
3. Open the repository's **Settings**, then **Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch **main**, folder **/(root)**, then click **Save**.
6. Wait a few minutes. GitHub will show the public HTTPS address on the Pages screen.

## Install on iPhone

Open the public address in Safari. Tap the Share button, choose **Add to Home Screen**, then **Add**.

## Update the app

Upload replacement files to the same repository. When changing the app, also change `video-pocket-v1` in `service-worker.js` to `video-pocket-v2`, then `v3`, and so on. This helps installed copies refresh.

## Important limitations

- Direct links ending in `.mp4`, `.mov`, or `.webm` work best.
- The video host must permit browser access and downloads. Some hosts block this.
- A normal YouTube, TikTok, Instagram, Facebook, or similar page link is not a direct video-file link and usually will not work.
- Only save content you own or have permission to download.

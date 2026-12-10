# Cathartic Counseling Services, PLLC: website

Static website for Cathartic Counseling Services, PLLC (Harrisburg, NC). Plain HTML, CSS and JavaScript with no build step, ready for GitHub Pages.

## Folder structure

```
/
├── index.html            Home ("Metamorphosis" design)
├── about.html            About Paulette
├── services.html         Services
├── fees.html             Fees & FAQ
├── contact.html          Contact
├── 404.html              Page-not-found
├── .nojekyll             Tells GitHub Pages to serve files as-is
└── assets/
    ├── css/styles.css    All site styles
    ├── js/main.js        Mobile menu, breathing animation, picker, background-video handling
    ├── images/
    │   ├── logo.png, favicon-32.png, apple-touch-icon.png
    │   ├── dr-dee.jpg, dr-dee-sm.jpg  (Dr. Dee's headshot: About, Home, Services)
    │   ├── blue-butterfly.jpg   (Services page banner)
    │   └── calm-armchair.jpg    (Fees page banner)
    └── video/
        ├── clouds.mp4 + poster          (Home: hero background)
        ├── sunlight-trees.mp4 + poster  (Home: "Cathartic" quote background)
        └── monarch-flight.mp4 + poster  (Home: "Ready to emerge?")
```

## Publish on GitHub Pages

1. Create a new repository on GitHub (for example `cathartic-counseling`).
2. Upload everything in this folder to the root of the repository, keeping the folder structure.
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**, branch **main**, folder **/ (root)**, then **Save**.
5. After a minute or two the site is live at `https://<your-username>.github.io/<repository-name>/`.

### Custom domain (optional)
In **Settings → Pages → Custom domain**, enter the domain (for example `catharticcounseling.com`), then add the DNS records GitHub shows you at your domain registrar. Turn on **Enforce HTTPS** once it's available.

## Booking and client portal

All booking, messaging and sign-in buttons link to the practice's SimplePractice portal (`cathartic.clientsecure.me`), so nothing on this site collects personal or health information.

## Before launch: fill in the placeholders

Search the HTML files for `[` to find every placeholder, including:
- Phone, email, street address, ZIP, office hours
- Session fees and lengths, insurance accepted, sliding scale, payments, cancellation policy, wait time
- Education, therapy approaches, memberships, and parts of Paulette's bio
- Photos (portrait, office, map) and the welcome video

Have Paulette review all copy written in her voice (quotes, picker notes, bio), and have Dr. Dee review her profile and the Services descriptions for trauma recovery, eating disorders and holistic care.

To swap a photo placeholder for an image, put the file in `assets/images/` and replace the placeholder `<div>` with an `<img src="assets/images/your-photo.jpg" alt="Description" style="…same size styles…">`.

## Stock media credits

Free to use commercially; attribution not required, but credited here for good practice.

| File | Source | License |
|---|---|---|
| blue-butterfly.jpg | Joe Dudeck, Unsplash: unsplash.com/photos/eolJEhyG3ow | Unsplash License |
| calm-armchair.jpg | Joshua Lawrence, Unsplash: unsplash.com/photos/SoIVYqEgnRQ | Unsplash License |
| clouds.mp4 | Mixkit: "White clouds moving across a clear blue sky" (51102) | Mixkit Stock Video Free License |
| sunlight-trees.mp4 | Mixkit: "Sunlight Through Tree Branches" (101527) | Mixkit Stock Video Free License |
| monarch-flight.mp4 | Mixkit: "Monarch butterfly takes flight" (4276) | Mixkit Stock Video Free License |

Videos are muted, loop, pause when scrolled out of view, and don't play for visitors who have "reduce motion" turned on.

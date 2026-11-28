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
    ├── js/main.js        Mobile menu, breathing animation, "What's weighing on you?" picker
    └── images/
        ├── logo.png
        ├── favicon-32.png
        └── apple-touch-icon.png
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
- The second clinician's name, credentials, photo and bio
- Photos (portrait, office, map) and the welcome video

Have Paulette review all copy written in her voice (quotes, picker notes, bio).

To swap a photo placeholder for an image, put the file in `assets/images/` and replace the placeholder `<div>` with an `<img src="assets/images/your-photo.jpg" alt="Description" style="…same size styles…">`.

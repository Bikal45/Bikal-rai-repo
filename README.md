# Bikal Rai — Personal Website

A static, responsive personal website built with HTML, CSS, and JavaScript. It is configured for free GitHub Pages hosting and does not require a custom domain.

## Run locally

Requires Node.js 18 or newer. No packages to install.

```sh
npm start
```

Open [http://localhost:3000](http://localhost:3000).

## Contact form

The form opens the visitor's default email app with a message addressed to `raibikal055@gmail.com`. The visitor must press Send in that email app. GitHub Pages does not run the Node.js backend needed to receive messages directly.

## Publish on GitHub Pages

1. Push this repository to the `main` branch of a public GitHub repository.
2. In the repository, open **Settings → Pages** and select **GitHub Actions** as the build and deployment source.
3. The included workflow deploys on each push to `main`.

The default URL will be `https://bikal45.github.io/bikalrai-site/`. No domain purchase is required.

Update the name, bio, location, email address, social links, and photos in `index.html` and `assets/`.

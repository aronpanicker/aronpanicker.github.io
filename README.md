# aronpanicker.github.io

My personal website. A bright desktop for photographs, film notes, books,
recipes, and things I am working on.

Static HTML and CSS with a small JavaScript file. No build step or dependencies.
Navigation, posts, category filters, recipes, and photographs remain available
without JavaScript. JavaScript adds the Linz clock, photo viewer, and window
minimize controls.

Open `index.html` in a browser, or serve the folder:

```sh
python3 -m http.server
```

Every page shares `styles.css` and `desktop.js`. Posts live at the repository
root as `movie-*.html`, `book-*.html`, `blog-*.html`, and `recipe-*.html`, and
are listed in `posts.html`. `photos.html` contains the contact sheet.

Photographs in `assets/photos/` are my own. The gallery's 28 digital photographs link to
their original VSCO posts, with the camera labels from those captions. The 29
film photographs in `assets/photos/film/` are from
35mm Kodak Gold 200 scans, exported as smaller gallery images and larger viewer
images. The Oktoberfest travel note also includes two iPhone photographs in
`assets/photos/oktoberfest/`, with smaller page images and larger viewer images.
The gallery can be filtered by film or digital, with keyboard navigation
in the photo viewer. Interface icons
live in `assets/icons/`. All images are served locally; no external fonts or
scripts are loaded.

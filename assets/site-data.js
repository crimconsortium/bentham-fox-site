/*
  BENTHAM FOX SITE DATA  (the one file to edit)
  ------------------------------------------------------------------
  Everything that changes often lives here: pictures, product list,
  prices and checkout links.

  PICTURES ("slots")
  Every picture on the site is a slot. While its "src" is "" the
  site shows a tidy dashed box saying what goes there and the ideal
  size. To fill a slot, put the image file in assets/img/ and type
  its path in "src", for example "assets/img/logo.png". Write a
  short description of the picture in "alt" for screen readers.

  PRODUCTS
  - id:       short unique name, no spaces
  - name:     shown under the picture
  - intro:    one line shown under the name
  - price:    number in US dollars (shown as "$15" or "$3.33")
  - image:    path to the product picture ("" shows the slot)
  - imageAlt: description of the picture for screen readers
  - slot:     what the empty slot says
  - buyUrl:   the Fourthwall product page. Leave "" until the item is
              live. As soon as a full https:// link is pasted here
              the item shows a working "Buy on Fourthwall" link. No
              other change is needed.
  - status:   "coming-soon" (default) or "hidden" (leaves the item
              off the page). A filled-in buyUrl wins over
              "coming-soon".

  SITE ADDRESS
  https://benthamfox.com, set as BASE in build.py and in the pages.
*/
window.BENTHAM_FOX = {
  currency: "USD",

  images: {
    homeMeet: {
      src: "assets/img/home-fox-paws.webp",
      alt: "",
      slot: "Picture of Bentham Fox goes here",
      size: "Square, 1200 x 1200 px"
    },
    aboutPortrait: {
      src: "assets/img/bentham-fox-about.jpg",
      alt: "Bentham Fox in his straw hat, black coat and white frill, seated against dark red velvet, the tip of his tail showing behind his shoulder",
      slot: "Picture of Bentham Fox goes here",
      size: "Upright, 900 x 1200 px"
    }
  },

  products: [
    {
      id: "tee",
      name: "Bentham Fox Portrait Tee",
      intro: "The portrait, front and center. For lectures, conferences and the greatest number of ordinary days.",
      price: 15,
      image: "assets/img/products/tee.jpg",
      imageAlt: "Black tee with a photo of Bentham Fox in his straw hat, black coat and white cravat, outlined in white, printed on the chest",
      slot: "Tee artwork goes here",
      buyUrl: "https://shop.benthamfox.com/products/bentham-fox-portrait-tee",
      status: "coming-soon"
    },
    {
      id: "tee-face",
      name: "Bentham Fox Face Tee",
      intro: "Just the face and the hat.",
      price: 15,
      image: "assets/img/products/tee-face.jpg",
      imageAlt: "Black tee with a photo of the face of Bentham Fox in his straw hat printed on the chest",
      slot: "Face tee artwork goes here",
      buyUrl: "https://shop.benthamfox.com/products/bentham-fox-face-tee",
      status: "coming-soon"
    },
    {
      id: "mug-portrait",
      name: "Bentham Fox Portrait Mug",
      intro: "For the coffee that the calculation of pleasure and pain requires.",
      price: 12,
      image: "assets/img/products/mug-portrait.jpg",
      imageAlt: "Black mug with a photo of Bentham Fox in his straw hat, black coat and white cravat, outlined in white",
      slot: "Portrait mug artwork goes here",
      buyUrl: "https://shop.benthamfox.com/products/bentham-fox-portrait-mug",
      status: "coming-soon"
    },
    {
      id: "mug",
      name: "Bentham Fox Face Mug",
      intro: "He watches while you drink.",
      price: 12,
      image: "assets/img/products/mug.jpg",
      imageAlt: "Black mug with a photo of the face of Bentham Fox in his straw hat",
      slot: "Face mug artwork goes here",
      buyUrl: "https://shop.benthamfox.com/products/bentham-fox-mug",
      status: "coming-soon"
    },
    {
      id: "notebook",
      name: "Bentham Fox Portrait Notebook",
      intro: "Spiral bound, with 120 lined pages for field notes and reforms.",
      price: 14,
      image: "assets/img/products/notebook.jpg",
      imageAlt: "Black spiral notebook with a photo of Bentham Fox, outlined in white, printed on the cover",
      slot: "Notebook artwork goes here",
      buyUrl: "https://shop.benthamfox.com/products/bentham-fox-portrait-notebook-2",
      status: "coming-soon"
    },
    {
      id: "notebook-face",
      name: "Bentham Fox Face Notebook",
      intro: "Just the face and the hat, keeping an eye on your notes.",
      price: 14,
      image: "assets/img/products/notebook-face.jpg",
      imageAlt: "Black spiral notebook with a photo of the face of Bentham Fox in his straw hat printed on the cover",
      slot: "Face notebook artwork goes here",
      buyUrl: "https://shop.benthamfox.com/products/bentham-fox-face-notebook-2",
      status: "coming-soon"
    },
    {
      id: "tote",
      name: "Bentham Fox Portrait Tote",
      intro: "Carries books, papers and other outputs.",
      price: 22,
      image: "assets/img/products/tote.jpg",
      imageAlt: "Black tote bag with a photo of Bentham Fox, outlined in white, printed on the front",
      slot: "Tote artwork goes here",
      buyUrl: "https://shop.benthamfox.com/products/bentham-fox-tote",
      status: "coming-soon"
    },
    {
      id: "tote-face",
      name: "Bentham Fox Face Tote",
      intro: "Just the face and the hat, with room for groceries.",
      price: 22,
      image: "assets/img/products/tote-face.jpg",
      imageAlt: "Black tote bag with a photo of the face of Bentham Fox in his straw hat printed on the front",
      slot: "Face tote artwork goes here",
      buyUrl: "https://shop.benthamfox.com/products/bentham-fox-face-tote",
      status: "coming-soon"
    },
    {
      id: "sticker",
      name: "Bentham Fox Portrait Sticker",
      intro: "For laptops, water bottles and office doors.",
      price: 5,
      image: "assets/img/products/sticker.jpg",
      imageAlt: "Sticker of Bentham Fox in his straw hat, black coat and white cravat, cut out with no border",
      slot: "Sticker artwork goes here",
      buyUrl: "https://shop.benthamfox.com/products/bentham-fox-portrait-sticker",
      status: "coming-soon"
    },
    {
      id: "sticker-face",
      name: "Bentham Fox Face Sticker",
      intro: "Just the face and the hat, again. This one sticks.",
      price: 5,
      image: "assets/img/products/sticker-face.jpg",
      imageAlt: "Sticker of the face of Bentham Fox in his straw hat, cut out with no border",
      slot: "Face sticker artwork goes here",
      buyUrl: "https://shop.benthamfox.com/products/bentham-fox-face-sticker",
      status: "coming-soon"
    },
    {
      id: "magnet-crimrxiv",
      name: "CrimRxiv Magnet",
      intro: "The CrimRxiv logo in orange on white, 3 x 3 in. CrimRxiv is the open-access hub and repository for criminology.",
      price: 6,
      image: "assets/img/products/magnet-crimrxiv.jpg",
      imageAlt: "Square white magnet with the orange CrimRxiv logo",
      slot: "Magnet artwork goes here",
      buyUrl: "https://shop.benthamfox.com/products/crimrxiv-magnet",
      status: "coming-soon"
    }
  ],

  productSlotSize: "Square, 1200 x 1200 px"
};

window.BENTHAM_FOX.hidePricesUntilLive = true;

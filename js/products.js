window.DEKEL = window.DEKEL || {};

DEKEL.products = [
  {
    id: "sleeve-cognac",
    name: "Buttero Sunglasses Sleeve",
    price: 68,
    category: "sleeves",
    tag: "Italian leather",
    image: "images/sleeve-cognac.jpg",
    images: ["images/sleeve-cognac.jpg", "images/sleeve-midnight.jpg"],
    colors: ["Cognac", "Midnight"],
    blurb: "A slim sleeve cut from Conceria Walpier Buttero, veg-tanned in Tuscany. Palm stamp. Saddle-stitched by hand.",
    description:
      "Sunglasses sleeve in Italian Buttero from Conceria Walpier. Vegetable-tanned so the hide darkens and glows with carry. Closed with a saddle stitch and marked with the Dekel palm. Made to order in San Francisco.",
    ig: "https://www.instagram.com/dekeleathercraft/p/Db6T6qgj1V8/",
  },
  {
    id: "cardholder-classic",
    name: "Classic Cardholder",
    price: 58,
    category: "cardholders",
    tag: "Bestseller",
    image: "images/cardholder-classic.jpg",
    images: ["images/cardholder-classic.jpg"],
    colors: ["Cognac"],
    blurb: "Minimal cardholder, white saddle stitch, Dekel stamp on the face. Holds the cards you actually use.",
    description:
      "Our beloved minimalist cardholder. Full-grain leather, hand saddle-stitched in white thread, with the Dekel mark pressed into the hide. Pocket-thin. Special orders welcome.",
    ig: "https://www.instagram.com/dekeleathercraft/p/DXhqG9TmaoL/",
  },
  {
    id: "cardholder-twotone",
    name: "Two-Tone Cardholder",
    price: 72,
    category: "cardholders",
    tag: "Palm stamp",
    image: "images/cardholder-twotone.jpg",
    images: ["images/cardholder-twotone.jpg", "images/cardholder-duo.jpg"],
    colors: ["Tan / Burgundy"],
    blurb: "Two hides, one stitch line. Tan over burgundy with the palm stamp on the front panel.",
    description:
      "Duo-coloured cardholder for your essentials. Two skins meet at a clean pocket edge, saddle-stitched, palm-stamped. DM us a colour pair if you want it built your way.",
    ig: "https://www.instagram.com/dekeleathercraft/reel/DIITs0sxT7q/",
  },
  {
    id: "cardholder-wine",
    name: "Wine-Thread Cardholder",
    price: 62,
    category: "cardholders",
    tag: "Wine stitch",
    image: "images/cardholder-wine.jpg",
    images: ["images/cardholder-wine.jpg"],
    colors: ["Russet"],
    blurb: "Russet leather, wine-coloured thread. A quiet piece for cards and a little cash.",
    description:
      "Minimalist cardholder in a warm russet hide, hand-sewn with wine thread. The stitch is the whole point. Great for everyday essentials.",
    ig: "https://www.instagram.com/dekeleathercraft/p/DHbysPyToLp/",
  },
  {
    id: "charm-horse",
    name: "Horse Purse Charm",
    price: 36,
    category: "charms",
    tag: "Hand sewn",
    image: "images/charm-horse.jpg",
    images: ["images/charm-horse.jpg"],
    colors: ["Blue / Mustard"],
    blurb: "A tiny leather horse for your bag. Hand-sewn, fringed mane, hanging strap.",
    description:
      "Handmade leather charm for your purse. Cut, stuffed, and saddle-stitched by hand, with a fringed mane and a hanging strap. Colour pairs on request.",
    ig: "https://www.instagram.com/dekeleathercraft/p/DHfE6H7xGq4/",
  },
  {
    id: "sleeve-midnight",
    name: "Midnight Sunglasses Sleeve",
    price: 68,
    category: "sleeves",
    tag: "Cross stitch",
    image: "images/sleeve-midnight.jpg",
    images: ["images/sleeve-midnight.jpg", "images/sleeve-cognac.jpg"],
    colors: ["Midnight"],
    blurb: "Near-black sleeve with a gold cross-stitch at the mouth. Slides over a pair and stays put.",
    description:
      "A dark, close-fitting sunglasses sleeve with a decorative cross-stitch in gold thread. Same Italian leather family as the cognac sleeve. Built to last a decade of pockets.",
    ig: "https://www.instagram.com/dekeleathercraft/reel/DHNHeYBRqiO/",
  },
  {
    id: "wallet-bifold",
    name: "Bifold Wallet",
    price: 98,
    category: "wallets",
    tag: "Everyday",
    image: "images/wallet-bifold.jpg",
    images: ["images/wallet-bifold.jpg"],
    colors: ["Cognac"],
    blurb: "Slim bifold, Dekel script on the face, contrast stitch. Cards, cash, done.",
    description:
      "A slim bifold in full-grain leather, stamped Dekel, saddle-stitched in a dark contrast thread. Breaks in, never breaks down. Family-made in California.",
    ig: "https://www.instagram.com/dekeleathercraft/",
  },
  {
    id: "dopp-kit",
    name: "Travel Dopp Kit",
    price: 148,
    category: "bags",
    tag: "Made to order",
    image: "images/dopp-kit.jpg",
    images: ["images/dopp-kit.jpg"],
    colors: ["Cognac"],
    blurb: "Zippered travel kit with a rolled handle. Heavy stitch, brass hardware.",
    description:
      "A compact leather dopp kit: rolled handle, brass zip, saddle-stitched panels. Built as a gift that actually gets used. Custom sizes on request.",
    ig: "https://www.instagram.com/dekeleathercraft/p/DHFMkCVv5K0/",
  },
];

DEKEL.categories = [
  { id: "all", label: "All" },
  { id: "cardholders", label: "Cardholders" },
  { id: "sleeves", label: "Sleeves" },
  { id: "wallets", label: "Wallets" },
  { id: "charms", label: "Charms" },
  { id: "bags", label: "Bags" },
];

DEKEL.byId = function (id) {
  return DEKEL.products.find(function (p) {
    return p.id === id;
  });
};

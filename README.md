# Featured Product section

A responsive product section in plain HTML, CSS and vanilla JavaScript. No frameworks or libraries.

## Run it
Open `index.html` in a browser, or serve the folder with `python -m http.server` and visit http://localhost:8000.

## Files
- `index.html`: semantic page structure
- `styles.css`: mobile-first styles with breakpoints at 600px and 840px
- `script.js`: stock data, selector state, cart counter and carousel buttons
- `*.svg`: original placeholder product illustrations

## Decisions
- One `state` object and one `render()` function, so the image, sizes, stock text and button always agree.
- Stock is stored per colour and size. Changing colour updates which sizes are in stock; choosing a size fades the other colours that lack it.
- Colour and size are native radio buttons, so they work with a keyboard.
- The cart cannot take more units than are in stock.
- The related row uses CSS scroll snap, with small JavaScript arrow buttons below 840px.

## With more time
- Keep the cart after a page reload using localStorage.
- Use real product photos in responsive sizes.
- Rebuild it as a Shopify Liquid section that reads variants from the store.
- Add automated tests for the stock logic.

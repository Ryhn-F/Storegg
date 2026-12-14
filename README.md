# Storegg

A mini marketplace app built with Expo and React Native. Users get a coin balance, browse products from the
[Fake Store API](https://fakestoreapi.com), buy and sell products with coins, and earn more coins by cracking eggs
in the **Lucky Egg** minigame.

- **Author:** Muhammad Rayhan Firdaus
- **NIM:** 3002816040

---

## Features

### Home (product list)

- Products are fetched from `https://fakestoreapi.com/products`.
- Search box that filters products by name.
- Coin balance in the header. Tapping it opens the Lucky Egg minigame.
- Button to switch between **grid view** and **list view**.
- **My Products** button.
- Pull down to refresh the list.

### Product Detail

- Back button.
- Product image, name, category, price and description, fetched from `https://fakestoreapi.com/products/{id}`.
- **Buy Now** takes the price from the balance and adds the product to My Products. The button is disabled, and
  shows how many coins are missing, when the balance is too low.
- **Sell** gives the coins back and removes the product from My Products.

### My Products

- Back button.
- Every product the user bought, with the total number of items and their total value.
- Stored on the device with **redux-persist** and **AsyncStorage**, so it is still there after the app is closed.
- When nothing has been bought yet, an empty state with a button back to the products.

### Lucky Egg (minigame)

- Back button.
- Shows every possible prize: **10, 25 or 50 coins**.
- Tap the egg to crack it. The egg then shows as cracked, with a random prize.
- The prize is added to the coin balance straight away.

### Coins

- New users start with **100 coins**.
- Product prices are the API's dollar prices rounded to whole coins (for example $109.95 becomes 110 coins).
- The balance and owned products are saved on the device.

---

## Additional features

| Feature                            | What it does                                                                                                                                                                                                                                               | Where                                                              |
| ---------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------ |
| **Fetch API using TanStack Query** | All API calls go through TanStack Query (`useQuery`), which handles loading, errors, caching and refetching. Data that was already loaded is cached and shows instantly.                                                                                   | `src/hooks/use-products.ts`, `src/api/products.ts`                 |
| **Skeleton loading**               | While data loads, grey pulsing boxes in the shape of the real content are shown instead of a spinner, on Home (grid and list) and Product Detail. The pulse is turned off when the phone's _Reduce Motion_ setting is on.                                  | `src/components/skeleton.tsx`                                      |
| **Debounced search**               | The search waits until the user stops typing for 300 ms before filtering, instead of filtering on every key press.                                                                                                                                         | `src/hooks/use-debounced-value.ts`                                 |
| **Show image in fullscreen**       | Tapping the product image in Product Detail opens it fullscreen on a black background. Tap again, tap the ✕ button, or press Android back to close it.                                                                                                     | `src/screens/product-detail/fullscreen-image.tsx`                  |
| **Pinch to zoom**                  | In the fullscreen image: pinch to zoom up to 4×, drag to move around while zoomed, and double tap to zoom to 2.5× and back. Dragging stops at the edges of the image.                                                                                      | `src/screens/product-detail/fullscreen-image.tsx`                  |
| **Egg cracking animation**         | The first tap makes the egg wobble a little. The second tap shakes it harder, then it cracks with a small pop and the "+N coins!" prize springs in. Taps are ignored while an animation is playing, and there is a 3-second countdown before the next egg. | `src/screens/minigame/index.tsx`                                   |
| **Exit confirm modal**             | On Android, pressing back on the Home screen asks _"Are you sure you want to close Storegg?"_ with **Cancel** and **Exit** buttons, instead of closing the app right away.                                                                                 | `src/screens/home/exit-confirm.tsx`                                |
| **Dark mode support**              | Every screen, the header and the status bar have a light and a dark color set. All colors come from one theme file.                                                                                                                                        | `src/theme.ts`                                                     |
| **Dark / light mode switcher**     | A button next to the coin balance on Home lets the user choose **Light**, **Dark** or **System** (follow the phone's setting). The choice is saved on the device.                                                                                          | `src/components/theme-switcher.tsx`, `src/store/settings-slice.ts` |

Other small extras:

- A back button that always works: if a screen was opened directly with no history (for example a deep link), it
  goes to Home.
- Owned products show an "Owned" mark, and Product Detail shows "You own this product".
- Error states with a **Try again** button when the API can't be reached.
- Screen reader labels on buttons, images and the egg.

---

## Tech stack

| Purpose                                  | Library                                              |
| ---------------------------------------- | ---------------------------------------------------- |
| Framework                                | Expo SDK 58, React Native 0.88, React 19, TypeScript |
| Navigation                               | Expo Router (built on React Navigation)              |
| API fetching and caching                 | TanStack Query v5, with the built-in `fetch`         |
| App state (coins, owned products, theme) | Redux Toolkit + React Redux                          |
| Saving state on the device               | redux-persist + AsyncStorage                         |
| Animations and gestures                  | Reanimated 4, Gesture Handler 3                      |
| Images                                   | expo-image                                           |
| Icons                                    | lucide-react-native (+ react-native-svg)             |

---

## Project structure

```
src/
  app/                  Routes (Expo Router): one file per screen, kept thin
    _layout.tsx         Providers (Redux, redux-persist, TanStack Query), theme, navigation stack
    index.tsx           Home
    product/[id].tsx    Product Detail
    my-products.tsx     My Products
    minigame.tsx        Lucky Egg
  screens/              The UI of each screen
    home/               Home + exit confirm modal
    product-detail/     Product Detail + fullscreen zoomable image
    my-products/
    minigame/
  components/           Shared UI: product card, coin badge, skeleton, back button, theme switcher
  hooks/                useProducts / useProduct (TanStack Query), useDebouncedValue
  api/products.ts       Fake Store API calls, converts prices to coins
  store/                Redux store: wallet (coins + owned products) and settings (theme)
  theme.ts              Light and dark color palettes
  constants.ts          API URL, starting coins, egg prizes
assets/images/          Egg.png, Opened_Egg.png, app icons
```

Code depends in one direction only: `app → screens → components / hooks → store / api → constants`.

---

## Running the app

Requirements: Node.js and the **Expo Go** app on a phone (or an Android emulator / iOS simulator).

```bash
npm install
npx expo start
```

Then scan the QR code with Expo Go (Android) or the Camera app (iOS), or press `a` for an Android emulator.

Other commands:

```bash
npx expo lint        # lint
npx tsc --noEmit     # type check
```

> The exit confirm modal only appears on Android, because iOS has no back button that closes apps.

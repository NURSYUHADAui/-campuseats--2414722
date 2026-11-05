# CampusEats (BICS 3301)

A campus food-ordering web app built with React 19, Vite and React Router.
Author: Nursyuhada Athirah binti Supardi (2414722)

## Run it

```bash
npm install
npm run dev     # http://localhost:5173
npm run lint
npm run build
```

## Pages

| Route | Page |
|---|---|
| `/` | Vendor list |
| `/vendor/:id` | One vendor's menu, with the sort dropdown |
| `/cart` | Cart and checkout form |
| `/orders` | Placed orders |
| anything else | 404 page |

Menus are loaded from `public/api/vendors.json`. The cart and orders live in `CartProvider` and are saved to localStorage, so they survive a refresh.

## My shop

Vendor 1, **Kafe Mahallah Asiah** (`2414722-kafe-asiah`), is my own shop: 8 items in 4 categories (Burgers, Wraps, Sides, Drinks).

## Other vendors

TODO before submitting: keep ONE of these lines and delete the other.
- Vendors 2–4 (Kafe Mahallah Aminah, Halimah and Asma) were also written by me.
- Vendors 2–4 from <matric> and <matric> (data only).

## Personal feature (matric digit 2): Sort by price or popularity

- `src/components/SortSelect.jsx`: the controlled "Sort by" dropdown.
- `src/utils/sortMenu.js`: returns a sorted copy of a menu (price low to high, high to low, or popular first).
- `src/pages/VendorPage.jsx`: keeps the choice with `useLocalStorage('campuseats-sort')`, so it stays across vendors and refreshes.

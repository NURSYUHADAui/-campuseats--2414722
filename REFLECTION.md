# Week 1 reflection

Answer each question in 1–3 sentences, in your own words.

1. What is the difference between building a UI imperatively (plain DOM code) and declaratively (React)?
    Imperative (plain DOM) code spells out each step: find the element, create a node, change its text, append it. Declarative (React) code describes what the UI should look like for the current data, and React works out the DOM updates itself.

2. Why must a component name start with a capital letter?
    JSX treats lowercase names like <header> or <div> as built-in HTML tags. A capital letter such as <Header /> tells React it is a component function I wrote, so it calls that function instead of rendering an HTML element.

3. What does a fragment <>...</> do, and why not just use a <div>?
    A fragment lets a component return several elements as one group without adding an extra element to the page. A <div> would add an unnecessary node to the DOM, which can clutter the HTML and interfere with CSS layouts like grid or flexbox.

4. Name one benefit of splitting the UI into small components.
    Each component can be written, tested and reused on its own. For example, MenuItemCard is written once and reused for every dish, and a bug in the card is fixed in one file

# Week 6

1. **From Place order to the Orders page.** CheckoutForm runs `validateCheckout(values)`; if there are no errors it calls `handlePlaceOrder` in CartPage. That calls `placeOrders(user, cart, details)` in `services/orders.js`, which groups the cart by `vendorId` and writes one order per vendor in a single `writeBatch` with `status: 'Received'` and `createdAt: serverTimestamp()`. After the batch commits, CartPage calls `clearCart()` and `navigate('/orders')`. OrdersPage uses `useMyOrders()`, which already has an `onSnapshot` listener from `subscribeToMyOrders(uid)` on `where('studentUid', '==', uid)`. Firestore pushes the new order to that listener, which calls `setOrders` inside the hook. I never call `setOrders` myself because the listener is the single source of truth: my changes and the vendor's changes arrive the same way.

2. **Why this shape?** `orders` is a top-level collection because two people query it: students by `studentUid` and vendors by `vendorOwnerUid`. If orders were inside `users/{uid}`, a vendor could not list all their orders in one query. Each order copies `vendorName` and each item's `name` and `price` because an order records what was bought at that moment. If a vendor later changes a price or deletes an item, old orders still show what the student paid. Copying also means the Orders page needs one query instead of extra reads.

3. **My feature's data.** The sort uses the `price` and `popularity` fields of each menu document at `vendors/{vendorId}/menu/{itemId}`. Firestore sorts the query in `subscribeToMenu`:
   `const q = query(collection(db, 'vendors', vendorId, 'menu'), ...(SORT_QUERY[sortBy] ?? []))`
   where `SORT_QUERY.popular` is `[orderBy('popularity', 'desc')]`. Each user's choice is saved under `ce-sort-<uid>`.

# Week 7

1. **One rule explained (order create).**
allow create: if signedIn()
&& request.resource.data.studentUid == request.auth.uid
&& request.resource.data.status == 'Received'
&& request.resource.data.vendorOwnerUid == vendorOwner(request.resource.data.vendorId);
`signedIn()` stops guests. The `studentUid` line stops a user placing an order in someone else's name. `status == 'Received'` stops a student creating an order that is already Ready or Collected. The last line reads the vendor document and checks the order goes to the shop's real owner. All four must be true, or the write is denied.

2. **Who reads and writes what.**
- `users/{uid}`: read by that user or an admin; created by the user only as `student`; updated by an admin, or by the user without changing `role`.
- `vendors/{id}`: read by anyone if `approved`, otherwise only the owner or an admin; the owner can update but not change `approved` or `ownerUid`; an admin approves.
- `vendors/{id}/menu/{itemId}`: read by anyone; written only by the stall owner or an admin.
- `orders/{id}`: read by the student who placed it, the shop's owner or an admin; status changed only by the owner; pickup time changed or order deleted only by the student while it is Received.

3. **Why hiding buttons is not enough.** React runs in the student's own browser, so anyone can open F12 and call `updateDoc` on a menu item directly. Hiding the dashboard or using RoleRoute only changes what the UI shows. What actually stops it is `firestore.rules`: Google checks every request on the server, and the menu rule only allows a write if `vendorOwner(vendorId) == request.auth.uid` or the user is an admin, so the student gets permission-denied.

# Week 8

1. **My tests** (12 tests in 4 files, all passing with `npm run test:run`):
- `validation.test.js`: valid order gives no errors; empty fields are all reported; 23:15 is rejected. Catches a broken check that lets bad orders through.
- `MenuItemCard.test.jsx`: shows the name and "RM 7.50"; Add to cart calls `onAdd` with the item; a sold-out button is disabled. Catches price-format bugs and sold-out items being orderable.
- `ProtectedRoute.test.jsx` (useAuth mocked): a guest goes to the login page; a signed-in user sees the page. Catches a broken guard.
- `features.test.js` (personal feature): price low to high, popularity high to low, the input array is not changed, an item without popularity goes last. Catches sorting the original array in place.

2. **Deployment.** I ran `firebase login`, then `npm run deploy`, which runs `npm run build && firebase deploy` and uploads the `dist` folder and `firestore.rules` using my `firebase.json` and `.firebaserc` (project campuseats-2414722). Live URL: https://campuseats-2414722.web.app. One problem: creating the Firestore database failed with "Database ID '(default)' is not available, retry in 202 seconds"; I waited and refreshed, and the database was ready. Also, deep links like `/orders` would give a 404 without the rewrite `{ "source": "**", "destination": "/index.html" }` in `firebase.json`, which sends every path to the app so React Router picks the page.

3. **One thing I would change.** I would do each Firebase lab in its own week instead of catching up at the end, so I could test auth, then data, then rules one layer at a time. Technically, I would make `popularity` a counter updated from real orders instead of a number the vendor types, so "Most popular" shows what students actually buy.
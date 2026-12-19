# AI usage log

Using AI never costs marks; a vague or missing log does.
Add a new section every week, before you tag. Did not use AI? Write "None" under Tool(s).

## Week 1
- Tool(s): Claude
- What I asked for:
  - Why `npm create vite` would not run in PowerShell (execution policy error), and how to get through the Vite setup prompts.
  - How to undo `git remote add origin` after I typed the URL wrong (`.gi` instead of `.git`).
  - Why localhost stopped working after I closed my laptop.
  - Answers to the four REFLECTION.md questions (imperative vs declarative, capital letters, fragments, small components).
- What I kept, changed or rejected, and why:
  - Kept `Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned`, and chose plain JavaScript and ESLint in the Vite prompts. I rejected the React Compiler option because it adds complexity I do not need while learning.
  - Fixed the remote with `git remote set-url origin <correct URL>` instead of removing and re-adding it.
  - Used the reflection answers as a starting point and kept them short (1–3 sentences each), using my own MenuItemCard as the example for reusable components.
- One thing the AI got wrong and how I fixed it:
  - Nothing it said was wrong. The scaffold errors were my own typos (`--templatereact`, `latesthello-react` with missing spaces), which made Vite open its interactive prompts. I fixed it by retyping the command as `npm create vite@latest hello-react -- --template react`.

## Week 2
- Tool(s): Claude
- What I asked for:
  - Why `npm run dev` said there was no package.json, and why my week2-codealong page was blank even though the server started.
  - Whether I could write and run code directly on GitHub (Codespaces / github.dev).
- What I kept, changed or rejected, and why:
  - Kept its checklist: run `npm run dev` from inside the project folder, check the browser console (F12), and test with a one-line App.jsx to isolate the problem.
  - I only asked about setup and running problems this week; the AI did not write my Week 2 CampusEats components.
- One thing the AI got wrong and how I fixed it:
  - It could not find the cause of the blank page by reading my components, because they were all correct. Its first guesses were about the code, but the problem was outside it, so I had to check where I was running the server from and read the console error myself.

## Week 3
- Tool(s): Claude
- What I asked for:
  - Explanations of the Part B steps (fetching with useEffect, lifted cart state, controlled form validation), with example code.
  - A review of my vendors.json and App.jsx.
  - Help debugging the "Unexpected token '<'" error when fetching vendors.json.
  - What to do after I committed all of Week 3 in one go by mistake.
- What I kept, changed or rejected, and why:
  - Kept the fetch pattern with AbortController and the reloadKey retry, the `{ item, qty }` cart lines with `map`/`filter` updates, and the `validate(values)` function in CheckoutForm.
  - Fixed my vendors.json after the review: added the 2414722 prefix to every vendor and item id, added more items so my own shop (Kafe Mahallah Asiah) has 8 items in 4 categories, added the `popular` field, and made the category spelling consistent (Burgers, Sides, Wraps, Drinks, Rice, Noodles). The shop names, menu items, descriptions and prices are my own; I wrote all four shops myself.
  - Fixed App.jsx after the review: a wrong import, a crash from reading `vendors[0].id` before the data had loaded (now `selectedVendorId` starts as null and is set when data arrives), and the menu section rendering before a vendor was selected.
  - Built the Week 3 step of my personal feature (sort by price or popularity) by sorting a copy of the menu with `[...menu].sort(...)`.
  - Followed its advice not to rewrite git history to split the Week 3 commit; I kept the single commit and committed in smaller steps from Week 4 onwards.
- One thing the AI got wrong and how I fixed it:
  - It said renaming vendors.json would show "HTTP 404", but Vite returns index.html with status 200 for missing files, so the actual error was "Unexpected token '<' ... is not valid JSON". The real cause of my bug was the file being named `vendor.json` instead of `vendors.json`. I renamed it and checked it by opening http://localhost:5173/api/vendors.json in the browser.

## Week 4
- Tool(s): Claude
- What I asked for:
  - Explanations of Part B with example code: useLocalStorage, useVendors, the cart context (cart-context.js, CartProvider, useCart), and the pages and routes with React Router.
  - How to make my personal feature's Week 4 step (remember the sort choice) and how to commit and tag.
- What I kept, changed or rejected, and why:
  - Kept the hooks, CartProvider (cart and orders saved with useLocalStorage; count and total derived with reduce), the Layout + Outlet route table, VendorPage with `useParams`, and `navigate('/orders')` after a valid checkout.
  - Kept `useLocalStorage('campuseats-sort')` for the sort, called above the loading and error early returns so the hooks always run in the same order.
  - After the rubric check, moved the sort into its own files (`SortSelect.jsx` for the dropdown and `utils/sortMenu.js` for sorting a copy), because the rubric asks for the personal feature as its own component. I re-ran lint, build and all the tests after the change.
  - Replaced the default Vite README with a project description and a note that I wrote all four shops.
  - Checked every file and function name in the M1 report against my code at the react-done tag.
- One thing the AI got wrong and how I fixed it:
  - Its first Week 4 version put the sort dropdown and comparator inside VendorPage, which does not meet the rubric's "personal feature built as its own component(s)". I extracted SortSelect and sortMenu.
  - Its tag commands included `git push origin --delete react-done` before the tag had ever been pushed, which gave an error. I skipped that line and pushed the tag with `git push origin react-done`.
  ## Weeks 5–8 (Firebase)
- Tool(s): Claude
- What I asked for:
  - The personal feature steps for digit 2 (sort by price or popularity) for Weeks 5–8.
  - Help with errors: missing "test:run" script, "No test files found", and the Firestore "Database ID '(default)' is not available" error.
- What I kept, changed or rejected, and why:
  - Kept the lab-sheet structure (services layer, useSubscription, batch writes, the Lab 7 rules with TODOs 4–6 completed).
  - Added a numeric `popularity` to every menu item in vendors.json, because `orderBy('popularity')` leaves out documents without that field.
  - I did the Firebase console steps myself: .env.local, enabling Auth, creating the database, seeding, making my account admin, giving my shop to my vendor test account, publishing the rules, Rules Playground tests and deploying.
- One thing the AI got wrong and how I fixed it:
  - Its first version of some hooks called setState directly inside useEffect, which ESLint (react-hooks/set-state-in-effect) reported as errors. The setLoading/setError calls were moved into the reload handler, and lint, tests and the build were re-run.
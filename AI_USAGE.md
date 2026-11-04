# AI usage log

Using AI never costs marks; a vague or missing log does.
Add a new section every week, before you tag. Did not use AI? Write "None" under Tool(s).

## Week 1
- Tool(s):
- What I asked for:
- What I kept, changed or rejected, and why:
- One thing the AI got wrong and how I fixed it:

## Week 2
- Tool(s):
- What I asked for:
- What I kept, changed or rejected, and why:
- One thing the AI got wrong and how I fixed it:

## Week 3

**Tools:** Claude

**What I asked:**
- Explanations of the Part B steps (fetching with useEffect, lifted cart state, controlled form validation)
- Review of my vendors.json and App.jsx
- Help debugging the "Unexpected token '<'" error when fetching vendors.json

**What I kept / changed:**
- Kept the fetch pattern with AbortController and the reloadKey retry
- Fixed my vendors.json: added matric-number ids, the `popular` field and consistent category names; replaced placeholder menu items with ... (describe your changes)
- Wrote the sort feature myself / adapted ... (be specific)

**One thing the AI got wrong:**
- It said renaming vendors.json would show "HTTP 404", but Vite returns index.html with status 200 for missing files, so the actual error was "Unexpected token '<' ... is not valid JSON".

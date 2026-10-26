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

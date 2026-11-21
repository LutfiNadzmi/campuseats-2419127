# Week 1 reflection

Answer each question in 1–3 sentences, in your own words.

1. What is the difference between building a UI imperatively (plain DOM code) and declaratively (React)?

   Imperative UI building tells the browser how to create and update elements step by step. Declarative React code describes what the UI should look like

2. Why must a component name start with a capital letter?

   Component names must start with a capital letter so React knows they are custom components rather than regular HTML elements

3. What does a fragment <>...</> do, and why not just use a <div>?

   groups multiple elements without adding an extra element to the DOM. It keeps the HTML structure cleaner than using <div>

4. Name one benefit of splitting the UI into small components.

   Splitting the UI into small components makes the code easier to understand, reuse, and maintain.

# Week 6 reflection

Answer in your own words (4–8 sentences each).

1. Explain, step by step, what happens from the moment you click Place order until the new order appears on your Orders page. Name the functions in your own code that run, and say why you never call setOrders yourself.

   When I click Place order, CheckoutForm's handleSubmit validates the form and calls onPlaceOrder(values). That is handlePlaceOrder in CartPage.jsx, which awaits placeOrders(user, cart, details) in services/orders.js. placeOrders groups the cart lines by vendorId, creates a writeBatch, and does one batch.set for each vendor with status "Received" and serverTimestamp(), then commits it. After that, CartPage calls clearCart() and navigate('/orders'). OrdersPage uses useMyOrders, whose useEffect called subscribeToMyOrders, an onSnapshot listener on orders where studentUid equals my uid. When Firestore saves the new documents, the listener fires with a new snapshot and calls setOrders inside the hook. I never call setOrders myself because the listener is the one source of truth. A second copy of the state could drift, and the same listener also shows changes made in the console or from another browser.

2. Why is orders a top-level collection, and why does each order copy vendorName and each item’s name and price instead of storing only IDs?

   Orders belong to a student and to a vendor, so they don't belong inside one vendor's document. In a top-level collection I can query them by studentUid for my Orders page, and later by vendorId for a shop dashboard. Each order copies vendorName and each item's name and price because it is a record of what was bought at that time. If the shop changes a price or deletes a dish later, old orders must stay correct. Firestore also has no joins, so storing only IDs would need extra reads for every order on the page.

3. Your personal feature: which Firestore path and fields hold its data, and which line of your code reads it? Paste that line.

   The note is stored in the document orders/{orderId}, inside the items array. Each item is a map with itemId, name, price, qty and note. placeOrders writes it with `note: note ?? ""`. OrdersPage.jsx reads it with this line:
   {i.note && <span> · Note: {i.note}</span>}

# Bug this week

The Cart page went white. The console said "errors is not defined" in CheckoutForm. When I changed the first lines to accept defaultName, I deleted the line with the errors state, but the JSX still used errors. I put back `const [errors, setErrors] = useState({})` and the page worked again.

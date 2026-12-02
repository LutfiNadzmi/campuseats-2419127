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

# Week 7 reflection

1.  Copy one rule from your firestore.rules (the order or the menu rule) and explain it line by line: who is allowed, and which condition stops everyone else.

I chose the rule that lets a vendor change an order's status:

allow update: if signedIn()
&& resource.data.vendorOwnerUid == request.auth.uid
&& request.resource.data.diff(resource.data).affectedKeys().hasOnly(['status']);

signedIn() stops guests, because request.auth is null for them. The second line compares the vendorOwnerUid stored on the order with the uid of the person making the request, so only the owner of that shop can update it. A different vendor or a student fails here. The third line compares the new document with the old one with diff(). affectedKeys() lists the fields that changed and hasOnly(['status']) means status is the only one, so even the shop owner cannot change the price, the items or the notes. All three lines must be true, otherwise the write is denied.

2.  For users, vendors, menu and orders: who can read and who can write each one, according to your rules?

- users/{uid}: read by the user themselves or an admin. A user can create only their own document and only with role student. Update by an admin, or by the user as long as role does not change. Delete by an admin.
- vendors/{id}: read if approved is true, or by an admin, or by the owner. Create by an admin, or by a signed-in user for themselves with approved false. Update by an admin, or by the owner if approved and ownerUid stay the same. Delete by an admin.
- vendors/{id}/menu/{item}: read by anyone. Write by an admin or the owner of that vendor.
- orders/{id}: read by the student who placed it, the shop's owner or an admin. Create by a signed-in student for themselves, with status Received and the right vendorOwnerUid. Update by the shop's owner (status only) or by the student (pickupTime only, while Received). Delete by the student while Received. An admin can read orders but cannot change them.

3. Why is hiding the vendor buttons in React not enough to stop a student changing a menu price? What actually stops it?

   Hiding the vendor buttons only changes what my page shows. The code runs in the student's browser, so a student can open the console and call updateDoc on a menu item directly, without using my buttons at all. React cannot stop that. What stops it is firestore.rules, which Google checks on the server for every request. My menu rule is allow write: if isAdmin() || (signedIn() && vendorOwner(vendorId) == request.auth.uid). A student is not an admin and is not the owner of the shop, so the write is denied with permission-denied, which I showed in the Rules Playground.

# Bug this week

Student cant place order, missing value, it was cause by old cart in cache that got no ID, so after removing it and add new food it works.

# Week 8 reflection

1. List your tests (at least 3). For each: what it checks, and what bug it would catch.

   I have 15 tests that run with `npm run test:run`.
   - validation.test.js (4 tests) checks validateCheckout: a valid order gives no errors, empty fields give three errors, and times after 22:00 and before 07:00 are rejected. It would catch a wrong comparison such as > changed to >=, or a closing time typed wrongly.
   - MenuItemCard.test.jsx (3 tests) renders the card and checks the name and the price with two decimals, that clicking Add to cart calls onAdd with the item, and that a sold-out item has a disabled button. It would catch a card that adds the wrong item or lets a student order something sold out.
   - ProtectedRoute.test.jsx (2 tests) mocks useAuth and checks that a guest is sent to /login and a signed-in user sees the page. It would catch a bug that lets guests into /orders.
   - features.test.js (6 tests) checks my order notes: a note is saved on the right cart line only, the original cart is not changed, spaces are trimmed, a spaces-only note becomes empty, a missing note is treated as empty, and a long note is cut to 200 characters. It would catch notes landing on the wrong item, or empty or oversized notes being saved to Firestore.

2. Your deployment: the steps you ran, your live URL, and one problem you hit (e.g. 404 on refresh) with its fix.

   My live URL is https://campuseats-2419127.web.app. I ran firebase login, then firebase init hosting with the public directory set to dist and single-page app set to Yes. Then I ran npm run build and firebase deploy (later I used the deploy script, which runs both). The rewrite in firebase.json sends every path to index.html, so opening /orders in a new tab works. Deploy works first time and authentication all works.

3. One decision from Weeks 5–8 you would make differently now, and why.

My cart is saved in localStorage under one key, campuseats-cart, so two people who log in on the same browser share one cart, including the order notes. I did this in Week 4 because the cart was only a browser feature, and I kept it when I added accounts in Week 5. Now that orders are in Firestore, I would save the cart under a key that includes the user's uid, or in a carts/uid document, so each account has its own cart.

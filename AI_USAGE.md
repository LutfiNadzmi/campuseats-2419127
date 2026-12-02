# AI usage log

Using AI never costs marks; a vague or missing log does.
Add a new section every week, before you tag. Did not use AI? Write "None" under Tool(s).

# Week 1

- Tool(s): None
- What I asked for:
- What I kept, changed or rejected, and why:
- One thing the AI got wrong and how I fixed it:

# Week 2

- Tool(s): ChatGPT
- What I asked for: Explanation for this week code and to instafill food menu in vendors.js
- What I kept, changed or rejected, and why: Kept the food menu in vendors.js
- One thing the AI got wrong and how I fixed it: None

# Week 3

- Tool(s): Claude
- What I asked for: Step-by-step help with the Lab 3 sheet: converting vendors.js to JSON (and adding more menu items and shops), fetching with useEffect, the cart with quantities, the cart page, the checkout form with validation, and my digit-7 feature (order notes per item).
- What I kept, changed or rejected, and why: I kept the structure the lab sheet gave (lifted cart state, derived total and badge with reduce, validate() returning an errors object). I changed the placeholder shops and my own restaurant's data to match my menu, and saved the cart lines in lastOrder so the notes show on the "Order placed" page.
- One thing the AI got wrong and how I fixed it: It left a placeholder, `content = ( )`, in the App.jsx code it gave me, which caused a Vite parse error. After I fixed that, there was a duplicate block of code that overwrote `content`, so clicking Cart appeared to do nothing. I read through the if/else chain, found the duplicate block and deleted it.

# Week 4

- Tool(s): Claude
- What I asked for: Step-by-step help with the Lab 4 sheet: custom hooks (useLocalStorage, useVendors, useCart), a cart context with a provider, and the pages, layout and routes with React Router. Also my digit-7 feature (save order notes and show them on the Orders page).
- What I kept, changed or rejected, and why: I kept the structure from the lab sheet (hooks in src/hooks, context in src/context, pages in src/pages, Layout with Outlet). I kept derived values (count and total with reduce) instead of storing them. I moved the old CartPage out of components into pages and deleted the old file. Notes were already saved on each cart line, so placeOrder stores them in the order, and I only had to display them on OrdersPage.
- One thing the AI got wrong and how I fixed it: I checked the AI code against the lab sheet and nothing needed fixing (I think so).

# Week 5

- Tool(s): Claude
- What I asked for: help with Lab 5, starting from B5: my digit-7 feature (order notes need an account).
- What I kept, changed or rejected, and why: I kept the structure from the lab sheet (AuthProvider, useAuth, ProtectedRoute). For the feature, I show the note textarea only when useAuth() has a user, and a "Log in to add notes" link otherwise. The cart and its notes are still saved in the browser, so signed-in users' notes stay with the cart line.
- One thing the AI got wrong and how I fixed it: checked its code against the lab sheet and nothing needed fixing.

# Week 6

- Tool(s): Claude
- What I asked for: Step-by-step help with Lab 6 and helping me to understand how Firestore connect, the services layer and seeding, live reads with onSnapshot, placing orders in a batch, change and cancel, and my digit-7 feature.
- What I kept, changed or rejected, and why: I kept the services/hooks structure from the lab sheet. I added `note: note ?? ""` to the order items so Firestore does not get undefined.
- One thing the AI got wrong and how I fixed it: Claude’s CheckoutForm snippet showed only the first two lines, so I deleted the errors state line and the page went white, and I restored it.

# Week 7

- Tool(s): Claude
- What I asked for: Step-by-step help with Lab 7: user profiles and roles, RoleRoute, the vendor application and admin approval, the vendor dashboard, the security rules, and my digit-7 feature (vendors see order notes, students cannot edit them).
- What I kept, changed or rejected, and why: I kept the structure from the lab sheet (users/{uid}, useSubscription, RoleRoute). I skipped the optional photo step. I added a comment above the student update rule to show that the notes feature is covered by hasOnly(['pickupTime']).
- One thing the AI got wrong and how I fixed it: checked its code against the lab sheet and nothing needed fixing.

# Week 8

- Tool(s): Claude
- What I asked for: Step-by-step help with Lab 8: performance (memo, useCallback, useMemo, lazy loading), tests with Vitest and Testing Library, deploying to Firebase Hosting, and my digit-7 feature (tested note helpers in src/features.js).
- What I kept, changed or rejected, and why: I kept the structure from the lab sheet. I kept my note and changeNote in CartProvider, because the sheet's starter left them out. I wrapped the item objects in VendorPage in useMemo so memo(MenuItemCard) can actually skip renders. I added two extra validation tests (an early pickup time) and a few extra feature tests for edge cases. I trim notes when the order is placed and only cap the length while typing, so spaces between words still work.
- One thing the AI got wrong and how I fixed it: Claude just do npm run deploy when i have not put deploy script in package.json, so instead of npm run deploy, i just did manually both npm run build and firebase deploy --only hosting.

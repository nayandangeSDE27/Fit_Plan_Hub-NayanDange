FitPlanHub
So basically this is a platform where fitness trainers can post their workout plans and people can subscribe to them. I wanted to learn how authentication works in MERN stack and figured I'd build something practical instead of just doing tutorials.
How it works
Trainers sign up and they can create workout plans. Regular users sign up too and they can browse through all the plans. If they like a trainer they follow them, and their feed only shows stuff from trainers they follow. To see the full details of a plan (like the actual exercises and how long it takes) you need to subscribe to it first. Before subscribing you just see the basic info.
I also made a dashboard for trainers where they can see their plans and edit or delete them. Only trainers can do this obviously.
Tech stuff
Backend is Node and Express with MongoDB for the database. I'm using JWT for authentication because that's what most modern apps use. Passwords get hashed with bcrypt before storing them (learned this the hard way after my first version just stored plain text lol).
Frontend is React. I used Vite instead of create-react-app because it's faster. For routing I'm using React Router and Axios to hit the API endpoints. Didn't use any UI libraries - just wrote all the CSS myself. Took forever but I wanted to actually understand flexbox and grid instead of relying on Bootstrap.
Getting it running

First clone the repo:
git clone https://github.com/your-username/fitplanhub.git
cd fitplanhub

Then do the backend:
cd backend
npm install

You need to make a .env file with these:
PORT=5000
MONGO_URI=mongodb://localhost:27017/fitplanhub
JWT_SECRET=whatever_you_want_here

Start it:
npm run dev
Should see it running on port 5000.
For frontend open another terminal:
cd frontend
npm install
npm run dev
This one runs on port 5173 by default.
The API

Here's the main endpoints I made:
Auth stuff:
POST /api/auth/signup - make an account (user or trainer)
POST /api/auth/login - login and get your token

Plans:
GET /api/plans - see all plans (anyone can do this)
POST /api/plans - create a plan (trainers only)
PUT /api/plans/:id - edit your plan
DELETE /api/plans/:id - delete your plan

Other:
POST /api/subscriptions - subscribe to a plan (users)
GET /api/users/feed - get your personalized feed

The protected routes need you to send the JWT token in the headers. There's middleware that checks if you're logged in and what your role is.
Design choices
I went with a dark theme with some glassmorphism effects because I think it looks modern. Used CSS gradients for the backgrounds and some basic animations when you hover over cards. Everything's responsive - tested it on my phone and tablet.
The folder structure is pretty simple:

Backend has models, routes, and middleware folders
Frontend has components and pages in the src folder

What's missing
A few things I haven't done yet:
Real payment processing (right now subscribing just flips a boolean in the database)
Image uploads for the plans
Profile pictures
Email verification when you sign up

Might add Stripe later if I have time. Also thinking about letting users upload images to Cloudinary or something.
Issues I ran into
The JWT middleware gave me headaches at first. Took me a while to figure out the right way to attach the token to requests. Also had some problems with CORS that I eventually fixed in the Express config.
The subscription system is kind of basic right now. In a real app you'd want proper payment handling and maybe different subscription tiers. But for learning purposes this works fine.
Feel free to use this code if you want. The authentication flow should work for other projects too. Just change the .env variables and you're good to go.

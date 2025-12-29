# Smart Issue Board

Smart Issue Board is a simple web app that lets you create, track, and manage issues efficiently. You can submit issues, assign them to users, and monitor their status in an organized way.  

---

## 1. Why I Chose React

I decided to go with **React (Create React App)** for this project because it’s easy to build interactive UIs with reusable components. It also integrates really smoothly with Firebase, which I used for storing data. On top of that, React has a huge community, tons of tutorials, and hot-reloading makes development fast and enjoyable.  

---

## 2. How Firestore Is Structured

Here’s how I organized the data in Firestore:

users (collection)
└─ userId (document)
├─ name
├─ email
└─ role

issues (collection)
└─ issueId (document)
├─ title
├─ description
├─ status (open/closed)
├─ createdBy (userId)
├─ assignedTo (userId)
└─ createdAt (timestamp)

- The `users` collection keeps track of registered users and their roles.  
- The `issues` collection contains all the details about the issues, who created them, who they’re assigned to, their status, and when they were created.  

---

## 3. How I Handled Issues

To make sure the app runs smoothly:  

- All forms are validated before submission so nothing empty or invalid is saved.  
- Error messages are displayed clearly when something goes wrong.  
- I used Firestore’s `serverTimestamp()` to track when issues were created.  
- Async/await is used for all database operations to keep things consistent.  

---

## 4. What Was Tricky

A few things were challenging while building this:  

- Setting up the deployment on Vercel correctly and making sure the build folder was right.  
- Figuring out Firestore rules so that only authorized users can read/write data.  
- Handling real-time updates and asynchronous operations without bugs.  

---

## 5. What I’d Like to Improve Next

If I continue working on this project, I’d like to:  

- Add user authentication with roles (like admin or regular user)  
- Show real-time notifications when issues are updated  
- Improve UI/UX with search, filters, and maybe drag-and-drop for issues  
- Add some backend logic using Firebase Functions  

---

## 6. Check Out the Live App

You can see the app live here:  
[Smart Issue Board](https://smart-issue-board-j4i2fisy4-ishita-jhas-projects-696f72cd.vercel.app/)




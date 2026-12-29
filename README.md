# Cortical Care Investments website

Netlify hosts the site and receives enquiries. Firebase (optional) adds sign-in and saved enquiry history.
Do Part A first, test it, then Part B.

## Part A: website and enquiries

1. GitHub: new repository > *Add file > Upload files* > select every file (unzip first) > *Commit changes*.
2. https://app.netlify.com: sign up with GitHub > *Add new project > Import an existing project* > pick the repository. No build command. Deploy.
3. In the project open *Forms* > *Enable form detection*.
4. *Deploys > Trigger deploy > Deploy project* (required after step 3).
5. *Project configuration > Notifications > Form submission notifications > Add notification > Email*: corticalcare@yahoo.com, form `quote`. Click the confirmation link in that inbox (check Spam).
6. Send a test enquiry. It must appear under *Forms > quote* and arrive by email.

## Part B: accounts (Google, email, Yahoo)

Use a company-owned Google account, so the business keeps control.

1. https://console.firebase.google.com > *Create a project* (Analytics not needed). Stay on the free Spark plan.
2. In the project, add a **Web app** (`</>` icon). Copy the `firebaseConfig` values into `config.js` in place of `null`.
3. *Authentication > Get started > Sign-in method*: enable **Google** (choose a support email) and **Email/Password**.
4. *Authentication > Settings > Authorized domains > Add domain*: your Netlify address, such as `yoursite.netlify.app`, and your own domain if you have one.
5. *Firestore Database > Create database* > production mode. Open the *Rules* tab, replace everything with the contents of `firestore.rules`, and *Publish*. **Do not skip this.**
6. Commit the edited `config.js` on GitHub. Netlify redeploys by itself and "Sign In" appears in the menu.

### Yahoo (optional)
Create an app at https://developer.yahoo.com/apps/ with OpenID Connect *email* and *profile* permissions. Copy the redirect address shown by Firebase (*Sign-in method > Yahoo*) into it, paste Yahoo's Client ID and Secret into Firebase, then set `yahoo: true` in `config.js`. Never put the secret in `config.js` or GitHub.

## Test accounts before launch
- Sign in with a real Gmail address, save details, send an enquiry, and check it appears in *My enquiries*.
- Sign out, sign in with a second account: it must show none of the first account's details.
- Try *Create account* and *Forgot password*; check the emails arrive (and Spam).
- Try *Delete my account and data*.
- Google sign-in can be refused inside WhatsApp or Facebook's built-in browser. Open the site in Chrome or Safari.

## Running the business
- All enquiries (guests and members): Netlify *Forms > quote*, plus email.
- Members and history: Firebase *Authentication > Users* and *Firestore > users*.
- Offers: only email people whose record shows `marketing: true`.
- Limit who has access to Netlify, Firebase and GitHub; turn on two-step verification.
- Free plans have limits. Check Netlify *Usage* and Firebase *Usage* monthly.

## Privacy
Review the Privacy page with someone who knows Zimbabwe's Cyber and Data Protection Act before launch; registration with the regulator may apply.

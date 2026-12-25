# Crisis to Care

A page for first-generation and international students at American University: who to call right now, a short breathing and grounding exercise, and which campus office helps with what. In English, Hindi, Spanish and Chinese. See it at https://akbknight.github.io/crisis-to-care/

If you're in danger, call 911. If you want to talk to someone now, call or text 988, text HOME to 741741, or call AU ProtoCall at 202-885-7979.

## What it does, and what it doesn't

- The crisis page puts three ways to reach a person first, then walks through breathing and a "five things you can see" exercise.
- The navigator lists AU offices for four kinds of trouble, with a link to each office and an email to copy.
- The stories are made up, and they say so. An earlier version let people post and reply. Those posts never left the visitor's own browser, so somebody could have waited for an answer that was never coming. I took that out.
- There is no AI in it. An earlier README said there was. A model that guesses how bad somebody's night is has no place on a page like this without trained people behind it.
- Nothing you do on the page is saved or sent.

## Run it

```
npm install
npm run dev
npm run lint     # checks the types
npm run build
```

React, TypeScript and Vite. Every push to main builds the page and puts it online.

## Checked

Phone numbers on Dec 25, 2026, on the pages of the AU Counseling Center and Crisis Text Line. Room numbers are left out because I couldn't check them. If you find something out of date, please open an issue.

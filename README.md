# Frontend Mentor - Character counter solution

This is a solution to the [Character counter challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/character-counter-znSgeWs_i6). Frontend Mentor challenges help you improve your coding skills by building realistic projects. 

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [AI Collaboration](#ai-collaboration)

## Overview

### The challenge

Users should be able to:

- Analyze the character, word, and sentence counts for their text
- Exclude/Include spaces in their character count
- Set a character limit
- Receive a warning message if their text exceeds their character limit
- See the approximate reading time of their text
- Analyze the letter density of their text
- Select their color theme
- View the optimal layout for the interface depending on their device's screen size
- See hover and focus states for all interactive elements on the page

### Screenshot

![](./screenshot/Screenshot.jpeg)

### Links

- Solution URL: [Add solution URL here](https://your-solution-url.com)
- Live Site URL: [Add live site URL here](https://your-live-site-url.com)

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties
- Flexbox
- CSS Grid
- Mobile-first workflow
- SCSS
- Pure JS
- FontAwesome

### What I learned

- Creating SCSS structure to create components, variables, and mixins.
- Importing the Font Awesome vendor into SCSS
- Temporarily disable transitions when toggling the light and dark themes
- Using an array of objects to count characters, words, and sentences
- Limiting the number of letter density using the slice function
- Intl.Segmenter to count every emoji as 1 character
- Using localStorage to automatically save theme preferences

### Continued development

- Adding function in JavaScript to reduce amount of copy paste the same snippets
- Improving SCSS structure stylesheet for better styling

### AI Collaboration

**Google Gemini** - This helps me search for useful JavaScript function that works better and also discover the best JavaScript functions than before, but sometimes it can be stressful for me to try to debug them.
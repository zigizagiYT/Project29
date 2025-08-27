# Manual Test Plan

This document outlines the manual testing steps to ensure the quality and functionality of the "Types of AI" educational website.

## General

*   [ ] Open `index.html` in a modern web browser (Chrome, Firefox, Edge, Safari).
*   [ ] Verify that the page loads without any errors in the console.
*   [ ] Verify that the title of the page is "The Four Types of AI - An Interactive Guide".

## Navigation

*   [ ] Click on each link in the navigation bar.
*   [ ] Verify that each link takes you to the correct page.
*   [ ] On long pages, scroll down and click the "Back to Top" button.
*   [ ] Verify that the page scrolls to the top smoothly.
*   [ ] Check that the header is sticky and remains at the top of the page when scrolling.

## Theme Toggle

*   [ ] Click the "Toggle Theme" button.
*   [ ] Verify that the theme switches between light and dark mode.
*   [ ] Refresh the page.
*   [ ] Verify that the selected theme is preserved.
*   [ ] Change your operating system's theme preference.
*   [ ] Verify that the website's theme changes accordingly on first load.

## Responsiveness

*   [ ] Open the browser's developer tools and switch to device mode.
*   [ ] Test the website on different screen sizes (e.g., mobile, tablet, desktop).
*   [ ] Verify that the layout is responsive and the content is readable on all screen sizes.

## Quiz

*   [ ] Navigate to the quiz page.
*   [ ] Answer all the questions correctly.
*   [ ] Click the "Submit Quiz" button.
*   [ ] Verify that the score is 5/5 and the correct answers are shown.
*   [ ] Click the "Retake Quiz" button.
*   [ ] Verify that the quiz is reset.
*   [ ] Answer some questions incorrectly.
*   [ ] Click the "Submit Quiz" button.
*   [ ] Verify that the score is calculated correctly and the incorrect answers are highlighted.

## Tabs

*   [ ] Navigate to an AI type page (e.g., Reactive Machines).
*   [ ] Click on each tab button.
*   [ ] Verify that the corresponding content is displayed.
*   [ ] Verify that only one tab content is visible at a time.
*   [ ] Verify that the active tab button is styled differently.

## Tooltips

*   [ ] Navigate to the glossary page.
*   [ ] Hover over a term with a tooltip.
*   [ ] Verify that a tooltip with the definition appears.
*   [ ] Verify that the tooltip disappears when you move the mouse away.

## Interactive Comparison

*   [ ] Navigate to the comparison page.
*   [ ] Hover over a row in the table.
*   [ ] Verify that the row is highlighted.

## Accessibility

*   [ ] Use the Tab key to navigate through the website.
*   [ ] Verify that all interactive elements are focusable and have a visible focus state.
*   [ ] Verify that the "Skip to main content" link is the first focusable element and works correctly.
*   [ ] Use a screen reader (e.g., NVDA, VoiceOver) to navigate the website.
*   [ ] Verify that the content is read out in a logical order and that all images have appropriate alt text (or are decorative).
*   [ ] Use a color contrast checker to ensure that all text meets WCAG 2.1 AA standards.
*   [ ] Check that animations are disabled if the user has `prefers-reduced-motion` enabled.

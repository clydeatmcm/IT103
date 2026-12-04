# CSS Worksheet 4-Create Flexible Grids

## Troubleshoot (If any concern exists)

![Reset Current Task](./resetcurrenttask.png)

## index.html

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Worksheet 4 — Grid lab</title>
  <link rel="stylesheet" href="styles.css">
</head>
<body>
  <main class="card">
    <span class="kicker">THE GRID LAB</span>
    <h1>A fresh grid. Your move.</h1>
    <div class="fraction-board">
      <div class="tile item-1">Read</div>
      <div class="tile item-2">Try</div>
      <div class="tile item-3">Build</div>
    </div>
    <span class="stage-label">AUTO-FIT GALLERY</span>
    <div class="fluid-board">
      <div class="tile item-1">Read</div>
      <div class="tile item-2">Try</div>
      <div class="tile item-3">Build</div>
      <div class="tile item-4">Share</div>
      <div class="tile item-5">E</div>
      <div class="tile item-6">F</div>
    </div>
  </main>
</body>
</html>
```

## styles.css

```css
.fraction-board {
  /* Step 1 */
  display: grid;
  /* Step 2 */
  grid-template-columns: 2fr 1fr;
}

.fluid-board {
  /* Step 3 */
  display: grid;
  gap: 10px;
  /* Step 4 */
  grid-template-columns: repeat(3, 1fr);
  /* Step 5 */
  grid-template-columns: repeat(auto-fit, minmax(100px, 1fr));
}

```

## Explanation

The CSS code uses CSS Grid, which is a layout system that helps arrange elements into rows and columns on a webpage.

### 1. `.fraction-board`

css

```css
.fraction-board {
  /* Step 1 */
  display: grid;

  /* Step 2 */
  grid-template-columns: 2fr 1fr;
}
```

- Step 1: `display: grid;`
  - Turns the element into a grid container.
  - This allows you to arrange its child elements into rows and columns.
- Step 2: `grid-template-columns: 2fr 1fr;`
  - Creates two columns with different widths.
  - `2fr` means the first column gets 2 equal parts of the available space.
  - `1fr` means the second column gets 1 equal part.
  - This makes the first column twice as wide as the second column.

Example: If the available width is 900px:

- First column = 600px
- Second column = 300px

### 2. `.fluid-board`

css

```css
.fluid-board {
  /* Step 3 */
  display: grid;
  gap: 10px;

  /* Step 4 */
  grid-template-columns: repeat(3, 1fr);

  /* Step 5 */
  grid-template-columns: repeat(auto-fit, minmax(100px, 1fr));
}
```

- Step 3: `display: grid;`
  - Turns the element into a grid container.
  - Allows its child elements to be arranged in rows and columns.
- `gap: 10px;`
  - Adds a 10px space between grid items.
  - Prevents the items from touching each other.
- Step 4: `grid-template-columns: repeat(3, 1fr);`
  - Creates three columns with equal widths.
  - `repeat(3, ...)` means repeat the column size three times.
  - `1fr` means each column gets an equal share of the available space.
  Example: If the available width is 900px, each column gets 300px (not including the gaps).
- Step 5: `grid-template-columns: repeat(auto-fit, minmax(100px, 1fr));`
  - Automatically adjusts the number of columns based on the available space.
  - `auto-fit` tells the browser to fit as many columns as possible.
  - `minmax(100px, 1fr)` means each column must be at least 100px wide but can grow to fill the available space.
  - This makes the layout more flexible and responsive when the screen size changes.
  Example:
  - On a wide screen, more columns can fit.
  - On a smaller screen, fewer columns fit.
  - Each column adjusts its width automatically.

### Important Note

In `.fluid-board`, Step 5 overrides Step 4 because both use `grid-template-columns`.

This means the browser will use the Step 5 value:

css

```css
grid-template-columns: repeat(auto-fit, minmax(100px, 1fr));
```

Step 4 will not be applied because it is replaced by Step 5.

### Quick Summary

| CSS Property | Purpose |
| --- | --- |
| `display: grid;` | Enables CSS Grid layout. |
| `grid-template-columns: 2fr 1fr;` | Creates two columns with a 2:1 width ratio. |
| `gap: 10px;` | Adds 10px of space between grid items. |
| `repeat(3, 1fr)` | Creates three equal-width columns. |
| `auto-fit` | Automatically fits as many columns as possible. |
| `minmax(100px, 1fr)` | Sets the minimum and flexible maximum width of each column. |

In simple terms: CSS Grid helps organize elements into columns. The `fr` unit divides available space, `gap` adds spacing, and `auto-fit` with `minmax()` makes the layout adjust automatically to different screen sizes.

## Where to Learn More About CSS Grid

Here are some useful websites and interactive resources where you can learn more about CSS Grid, understand how it works, and practice writing CSS Grid code.

### Recommended Learning Resources

1. [MDN Web Docs – CSS Grid Layout](<https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Grids?utm_source=chatgpt.com>)

- A beginner-friendly guide to CSS Grid.
- Explains rows, columns, gaps, `fr`, and other important properties.
- Includes code examples.

2. [CSS Grid Garden](<https://cssgridgarden.com/?utm_source=chatgpt.com>)

- An interactive game for learning CSS Grid.
- Helps you understand grid properties by solving puzzles.
- Great for hands-on practice.

3. [Grid by Example](<https://gridbyexample.com/?utm_source=chatgpt.com>)

- Provides practical CSS Grid examples.
- Shows how different grid properties work.
- Includes video tutorials and demonstrations.

4. [web.dev – Learn CSS Grid](<https://web.dev/learn/css/grid?utm_source=chatgpt.com>)

- Explains CSS Grid step by step.
- Includes visual examples and interactive demonstrations.
- Covers responsive layouts and advanced grid concepts.

5. [CSS-Tricks – A Complete Guide to CSS Grid](<https://css-tricks.com/snippets/css/complete-guide-grid/?utm_source=chatgpt.com>)

- A detailed visual reference for CSS Grid.
- Explains CSS Grid properties with examples.
- Useful when you need to understand a specific CSS property.

6. [MDN – CSS Grid Practice Exercises](<https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Test_your_skills/Grid?utm_source=chatgpt.com>)

- Provides exercises to test your CSS Grid knowledge.
- Helps you apply what you have learned.

### Suggested Learning Order

If you are just starting with CSS Grid, I recommend following this order:

1. Start with MDN Web Docs to understand the basics.
2. Play CSS Grid Garden to practice what you learned.
3. Explore Grid by Example to see real code examples.
4. Read CSS-Tricks when you want to understand more advanced properties.
5. Complete the MDN exercises to test your knowledge.

Tip: Don't just read the tutorials. Try writing the CSS code yourself and experiment with different values. This is one of the best ways to understand how CSS Grid works.

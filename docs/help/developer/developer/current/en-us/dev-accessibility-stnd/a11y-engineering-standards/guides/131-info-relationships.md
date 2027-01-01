---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a6305bc0ffa607ed6ebf1df1002a7ed120ac7edbe491f7532370123f7e3c73a8
title: 1.3.1 Info & Relationships (A)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/dev-accessibility-stnd/a11y-engineering-standards/guides/131-info-relationships.md
canonical_url: https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/131-info-relationships.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1b99976195f1204cc051da4cb6342317981959893635e593a439908aa40567d4
---
# 1.3.1 Info & Relationships (A)

This guide explains Success Criterion (SC) 1.3.1 Info & Relationships, which requires that relationships and information presented visually are also available programmatically. It covers requirements, testing, and bug guidance for data tables, related form element groups, visible labels, headings, lists, and other page structure.

## Benefits

SC 1.3.1 Info & Relationships primarily benefits users with blindness or low vision. This SC makes sure that relationships in content and information that are presented visually are also presented programmatically, so that assistive technology (AT) users can understand it.

This SC is particularly important for data presented with visual cues, such as tables, groups of form elements, labels of form fields, the semantic structure of a page, headings, and lists. These visual cues must be conveyed by AT as well for users who cannot see. For instance, a heading that introduces a section of content is likely to be in larger, bolded text; this visual representation must also be conveyed by AT.

Success Criterion (SC) 1.3.1 Info & Relationships is very broad and covers a lot of different scenarios. Because of this, the guidance is broken out into sections based on the type of content being presented.

## Data tables

Sighted users perceive visual relationships in tables by looking at the rows and columns. These relationships need to be communicated by assistive technology as well. When information is presented in a table format, rows and columns must be programmatically determinable.

### WCAG requirements

Use table markup to present tables in a way that can be programmatically read by AT, rather than positioning linear data into a table with CSS. This includes:

- Column and row header relationships must be programmatically determinable.
- When tables have a visible title or caption, the title or caption is programmatically associated with the table element.
- Cells must be contained within row elements.
- When applicable, rows should be contained within semantic structures that communicate their type, such as `<thead>`, `<tbody>`, or `<tfoot>`.
- Visually indicated row or column groupings must use semantic markup to indicate that relationship.
- Cells which appear to be row or column headers need to programmatically represent themselves as headers as opposed to data cells.
- Cells which span multiple rows or columns need to use semantic markup defining their boundaries.

### Salesforce Accessibility Standards

No additional requirements.

**note:** Salesforce Accessibility Standards are specific requirements that go beyond the WCAG guidelines, but are required at Salesforce, and bugs get filed against them if not met.

### Best practices

- Follow the [SLDS: Data Table](https://www.lightningdesignsystem.com/2e1ef8501/p/86f13a-data-table/b/74d5d4) blueprint/use the Data Table base component.
- If you need to create your own table rather than using the SLDS data table, use native HTML `<table>` markup rather than ARIA wherever possible.

### Testing protocol

While many of the items in this section can be determined by examining the accessibility tree, testing the semantic markup with a screen reader is the quickest method to make sure things are working correctly.

**note:** Data grids at Salesforce have specific keyboard navigation instructions ([SLDS: Data Table Keyboard Navigation](https://www.lightningdesignsystem.com/2e1ef8501/p/86f13a-data-table)). However, to test the semantic markup of tables under SC 1.3.1, follow the instructions below.

#### NVDA/JAWS on Windows

1. On a page that appears to contain tabular data, press the letter T, and the screen reader should jump to the table element.
   - If the screen reader reports there are no tables, examine the DOM structure to make sure table markup is used.
2. Once you have reached the table, determine whether any title or captions are present, and if so, does the screen reader announce the title or caption when you navigate to it?
3. As you first navigate to the table, the screen reader should tell you the number of rows and columns. Make sure this count matches what is visually shown on screen.
4. After reaching the table, press Down Arrow once or twice to make sure you are within the bounds of the table. Now in Windows, press Ctrl+Alt+Arrow keys to move around the table.
   - As you move from column to column, make sure that any visible column header is announced.
   - As you move from row to row, make sure that any visible row header is announced.
   - Using this cell navigation technique, move to any column or row spans, and make sure these are accurately announced.

#### VoiceOver on Mac

1. On a page that appears to contain tabular data, make sure Single-Key Quick Nav is enabled by pressing VO+Q, then press the letter T to jump to the table element.
2. If VoiceOver reports there are no tables, examine the DOM structure to make sure native table markup (`<table>`) is used.
3. Once you have reached the table, determine whether any title or captions are present. VoiceOver should automatically announce the table's title or `<caption>` when you navigate to it.
4. As you first navigate to the table, VoiceOver should announce the number of rows and columns (for example, "Table, 5 rows, 4 columns"). Make sure this count matches what is visually shown on screen.
5. After reaching the table, press VO+Shift+Down Arrow to "interact" with the table. You will hear VoiceOver say "In table". Now, press the standalone Arrow Keys (Up/Down/Left/Right) without holding the VO keys to move systematically from cell to cell.
6. As you move horizontally from column to column with the Left/Right Arrow Keys, make sure that any visible column header is announced before the cell content.
7. As you move vertically from row to row with the Up/Down Arrow Keys, make sure that any visible row header is announced before the cell content.
8. Using this standalone arrow key technique, move to any column or row spans. VoiceOver will explicitly announce the boundaries (for example, "Spans 3 columns" or "Spans 2 rows").
9. (Optional) When you are finished testing the table, press VO+Shift+Up Arrow to stop interacting with it and return to regular page navigation.

#### Screen reader table navigation\: Quick reference

**note:** The default VO key combination is Control+Option or Caps Lock. For example, when a testing protocol says VO+Shift+Down Arrow, it means you can press Control+Option+Shift+Down Arrow or Caps Lock+Shift+Down Arrow.

| **Windows (NVDA/JAWS) shortcut**     | **Mac (VoiceOver) shortcut**              | **Purpose**                             |
| ------------------------------------ | ----------------------------------------- | --------------------------------------- |
| T (In Browse Mode)                   | VO+Q (to turn on single-key nav) then T | Jump to the next table on the page      |
| Down Arrow (to enter table bounds)   | VO+Shift+Down Arrow                   | Enter/Interact with the table structure |
| Ctrl+Alt+Arrow keys              | Standalone Arrow Keys (No VO modifier)    | True grid-axis cell-by-cell navigation  |
| Up/Down Arrow (to exit table bounds) | VO+Shift+Up Arrow                     | Exit/Stop interacting with the table    |

### Example bugs for data tables

- Information is arranged visually in rows and columns, but does not use semantic markup to identify this information as tabular data.
- Cells in a table are visually arranged or styled to appear as a row or column header, but do not use semantic markup to make their relationship programmatically determinable.
- Tables have a visible label or caption that is not programmatically associated with the table.
- Tables fail HTML validation, which results in AT either not navigating, or incorrectly reporting the cell's position within the table.
- If a component uses `role="grid"` and lacks an accessible name, it is a bug, but not under this SC (1.3.1). File it under [4.1.2 Name, Role, Value](https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/412-name-role-value.md).

### Not a bug

- Table header rows that contain blank cells, when no visible column header is present, are not bugs as long as the cells in question have a `role` of `cell`, rather than `header`. In other words, a blank cell in a header row should have a `role` of `gridcell`, or be a `<td>` rather than being a `<th>`.
- A component using `role="grid"` that lacks an accessible name is not a violation of 1.3.1; file under [4.1.2 Name, Role, Value](https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/412-name-role-value.md).

### Techniques and bug fix recommendations

- Add `<th>` elements with the appropriate scope attribute (`scope="col"` for column headers, `scope="row"` for row headers) to all header cells. See [SLDS: Data Table](https://www.lightningdesignsystem.com/2e1ef8501/p/86f13a-data-table/b/74d5d4) for more.
- Associate a visible table title with the table using `<caption>` as the first child of `<table>`, or use `aria-labelledby` pointing to a heading element that labels the table.
- For complex tables where scope is insufficient (multiple header levels), use `id` and `headers` attributes on `<th>` and `<td>` elements to explicitly associate each cell with its headers.
- If CSS or div-based layout has been used to create a visual table, refactor to semantic `<table>` markup, or apply the appropriate ARIA table roles (`role="table"`, `role="row"`, `role="columnheader"`, `role="rowheader"`, `role="cell"`).
- For responsive tables, make sure any technique used to linearize content on small screens still exposes header associations programmatically.

### Bug priority and impact levels

| **Impact level**             | **Priority** | **Description**                                                                                                                 |
| ---------------------------- | ------------ | ------------------------------------------------------------------------------------------------------------------------------- |
| Accessibility: Task Blocking | P1           | Rows or columns have visible header cells, but these are not programmatically defined in a way that allows AT to announce them. |
| Accessibility: Task Blocking | P1           | Information is arranged to visually appear as tabular data, but no table markup is present to convey the structure to AT.       |

## Related form element grouping

When form elements are visually grouped together, this typically implies for sighted users that the elements are related. This relationship must also be presented by assistive technology. For example, if there is a radio button group with many choices, the group must also be labeled to categorize them together.

### WCAG requirements

For checkbox groups, radio groups, and other related groups of elements, make sure the group label is programmatically associated with the group. Generally, this is done using a `<fieldset>` with a `<legend>`, or a similar ARIA technique such as `role="group"` with `aria-labelledby`. For more, see [SLDS: Radio button group](https://www.lightningdesignsystem.com/2e1ef8501/p/2052d7-radio-button-group).

For other groupings of related form fields, such as multiple input fields for an address, implement a container that contains the fields with a `role="group"` and using `aria-label` or `aria-labelledby` (pointing to a heading or text element introducing the group) to label the group.

### Salesforce Accessibility Standards

When buttons about the same topic are visually grouped together, for example in a chat bot widget, they must have a semantic grouping so assistive technology users understand the buttons are related.

In the following screenshot example, there is a chat message asking "Which food is your favorite?" and three button options appear underneath it: Pizza, Steak, and Salad. These buttons are visually related by being grouped up right under the chat message with this question, and must be programmatically related as well.

![Screenshot of chat message with three button options under it](https://developer.salesforce.com/docs/media/131-chat-message-button-options.png)

Although there are multiple ways to programmatically group together related buttons, one way to handle this grouping is by using a `<div>` to group the buttons together with an `aria-labelledby` attribute that points to the text of the chat, as in the following example:

```html
<p id="food-question">Which food is your favorite?</p>

<div role="group" aria-labelledby="food-question">
  <button type="button">Pizza</button>
  <button type="button">Steak</button>
  <button type="button">Salad</button>
</div>
```

**note:** Salesforce Accessibility Standards are specific requirements that go beyond the WCAG guidelines, but are required at Salesforce, and bugs get filed against them if not met.

### Best practices

No additional requirements.

### Testing protocol

1. While using a screen reader, tab through all form fields.
2. Make sure that as focus moves into a group, the group label is announced.

### Example bugs

- Checkbox or radio buttons are labeled with the group label, rather than their individual label.
- Form inputs are visually grouped with a visual heading or text to announce the group, but it is not announced by AT.

### Not a bug

- A group of visually adjacent but unrelated form fields does not require a group wrapper; the requirement applies only when there is a meaningful visual grouping relationship that must be conveyed.
- A single form field with a visible label does not need a group wrapper.

### Techniques and bug fix recommendations

Our goal is to provide a programmatic representation of what is seen on screen. If several fields appear to be grouped together, and they have a visible heading or group title, it can be helpful to wrap those fields in a container, give the container a `role` of `group`, and associate the group heading or title. As focus moves into the group, AT can report this fact, as well as announce the title. This technique can be helpful when there appears to be both a primary and secondary label. For example, a file upload widget may have a title such as the name of the field, or "Upload Files," but the actual control has a secondary name of "Browse for files".

### Bug priority and impact levels

| **Impact level**                   | **Priority** | **Description**                                                  |
| ---------------------------------- | ------------ | ---------------------------------------------------------------- |
| Accessibility: Difficult to Finish | P2           | Group labels are not programmatically associated with the group. |

## Visible labels announced by AT

Visible text labels typically appear adjacent to their form field. These labels must be associated with their corresponding form inputs so the relationship can be presented by assistive technology (AT).

**note:** There is some overlap between 1.3.1 Info & Relationships, 2.5.3 Label in Name, 3.3.2 Labels or Instructions, and 4.1.2 Name, Role, Value. When determining which success criterion to file bugs under, refer to the following table.

| **Success Criterion**                                         | **Question it answers**                                                                                                   | **Fails when**                                                                                                       |
| ------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| 1.3.1 Info & Relationships                                    | Is the visible label linked to its form field in a way that makes sure assistive technology (AT) reads the visible label? | Accessible name exists, but the visible text isn't the source.                                                       |
| [2.5.3 Label in Name](https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/253-label-in-name.md)                   | Does the accessible name contain the visible text?                                                                        | Accessible name doesn't include what is visible.                                                                     |
| [3.3.2 Labels or Instructions](https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/332-labels-or-instructions.md) | Is a visible label provided for the input? Are visible instructions provided if needed?                                   | No visible label exists for the field, or instructions are not present if needed (for example, on a required field). |
| [4.1.2 Name, Role, Value](https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/412-name-role-value.md)             | Does a name exist for the control?                                                                                        | No accessible name exists for a control at all.                                                                      |

### WCAG requirements

The visible label must be associated with the form field in a way that makes sure assistive technology (AT) reads the visible label. This can be done through a number of techniques (such as `label`/`for`, `aria-labelledby`, `aria-label`), but in general when using a screen reader, the field's visible name must be announced when the user tabs to the control.

### Salesforce Accessibility Standards

No additional requirements.

**note:** Salesforce Accessibility Standards are specific requirements that go beyond the WCAG guidelines, but are required at Salesforce, and bugs get filed against them if not met.

### Best practices

- Using the SLDS `<lightning-input>` automatically links labels and inputs via unique generated IDs.
- For native HTML, use a `<label>` with a `for` attribute that matches the `id` of the input.

### Testing protocol

#### Screen reader testing

1. Using a screen reader, press Tab to navigate to each form field on the page.
2. As focus lands on each field, the screen reader must announce the field's visible label. If the label is not announced, the field may be unlabeled or incorrectly associated.
3. Check for inputs where only placeholder text is present. Placeholder text alone is insufficient as an accessible label.
4. For custom components (for example, LWC inputs that wrap native inputs), confirm the screen reader announces the same name as the visible label text.
5. For inputs with two levels of context (for example, a visible field label and a group or section heading), confirm the screen reader announces both levels so the user has full context. Note that they should be announced only once, when focus first enters that group.

#### Accessibility tree check

1. Right-click any input and select Inspect.
2. In the Accessibility tab of Chrome DevTools, review Computed Properties.
3. Confirm the Name field matches the visible label text.

### Example bugs

- A form field has a visible label and is using a `<label>` element, but the `<label>` element is not associated with the input via a matching `for`/`id` pair, or the label does not wrap the input, so AT does not announce the label on focus.
- An input uses only placeholder text as its label. Placeholder disappears once the user begins typing.
- A custom LWC input renders a visible label as a `<span>` or `<div>` with no programmatic association to the underlying `<input>` element.
- An input has both a group heading and a field label, but only the field label is exposed to AT, so the user loses the group context needed to understand the field's purpose.
- `<lightning-input>` is used but the label is suppressed with `variant="label-hidden"` and no alternative is provided via `aria-labelledby` linking back to a custom visual label.

### Not a bug

- A required indicator present in the visible label text (for example, "First name (required)") or expressed via `aria-required="true"` on the input is sufficient, even if the asterisk character itself has no accessible name.

### Techniques and bug fix recommendations

- Use `<label for="inputId">Label text</label>` when using native HTML controls.
- If you are unable to use `label` and `for` markup, use ARIA to make sure the visible label is announced when tabbing to the control, for example `aria-labelledby`.
- For LWC components, make sure the label association is applied to the internal `<input>` element, not just a wrapper element.

### Bug priority and impact levels

| **Impact level**                   | **Priority** | **Description**                                                                                                 |
| ---------------------------------- | ------------ | --------------------------------------------------------------------------------------------------------------- |
| Accessibility: Task Blocking       | P1           | A form field has a visible label but the visible label is not announced by AT on focus.                         |
| Accessibility: Difficult to Finish | P2           | Placeholder text is the only label for an input field; the accessible name is lost once the user begins typing. |

## Headings

Headings are an important part of understanding the layout of a page. They organize major sections and sub-sections of content using text size and styling; and through their semantic heading level, they indicate to assistive technology users how sub-sections are related to one another and their parent sections. Headings are also used by screen reader users to quickly move from one section of a page to another.

### WCAG requirements

Headings visually used to describe sections of content must also be semantically identified. Headings must be properly nested to convey content hierarchy.

### Salesforce Accessibility Standards

No additional requirements.

**note:** Salesforce Accessibility Standards are specific requirements that go beyond the WCAG guidelines, but are required at Salesforce, and bugs get filed against them if not met.

### Best practices

- Headings should be used to identify section titles.
- Although using native HTML markup (such as `<h1>` `<h2>` etc.) is preferred, because of the dynamic nature of the Salesforce platform, `aria-level` (with `role="heading"`) may be used to adjust a hard-coded heading level if it appears in a different heading structure than it was originally designed for.
- In most cases, it is not recommended to skip heading levels. For example, if there is a heading level 2, a sub-section should not be a heading level 4 or greater.

### Testing protocol

1. Locate all text elements which appear visually as headings, and make sure they are semantically coded as such.
2. Identify each heading on a page and make sure that it fits logically within the heading structure.

### Example bugs

- Text that visually appears to announce a section of content is not marked up with a semantic heading.
- Heading markup is used for styling alone, such as to adjust the font size of text, rather than semantically to introduce a section of content.

### Not a bug

- This SC does not require headings on a page, just that if they exist, they are semantically marked up.
- It is not a bug if the hierarchy jumps backward cleanly (for example, an `<h4>` sub-section ends, and the next major section starts back at an `<h2>`).
- Although it is not a best practice, skipping heading levels is not a bug under WCAG (for example, if heading structure starts with `<h1>` but is immediately followed by an `<h3>`).

### Techniques and bug fix recommendations

- Adjust heading levels so they follow a logical order and do not skip levels.
- When components with hard coded heading levels are used in situations that were not anticipated, the programmatic heading level may be set with `aria-level`.

### Bug priority and impact levels

| **Impact level**                   | **Priority** | **Description**                                                                                                                                                 |
| ---------------------------------- | ------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Accessibility: Difficult to Finish | P2           | Text that visually introduces a page section is not marked up as a semantic heading, preventing screen reader users from navigating to that section by heading. |
| Accessibility: Limited Impact      | P3           | Heading levels are skipped in a way that breaks the logical content hierarchy and could confuse AT users navigating by heading level.                           |

## Lists

### WCAG requirements

Use semantic list markup to present lists in a way that can be read by AT, rather than simulating lists with styled elements. Techniques include:

- Use native HTML list elements (`<ul>`, `<ol>`, `<dl>`) or appropriate ARIA list roles (`role="list"`, `role="listbox"`, `role="menu"`, etc.).
- Each list item must use the appropriate list item element or `role` (`<li>`, `<dt>`/`<dd>`, `role="listitem"`, `role="option"`, `role="menuitem"`, etc.).

### Salesforce Accessibility Standards

- Semantic lists must not have any intervening elements between the parent list element and the subsequent list item, in the accessibility tree. If other elements are used for styling purposes, an ARIA presentational `role` must be added to the intervening elements.

**note:** Salesforce Accessibility Standards are specific requirements that go beyond the WCAG guidelines, but are required at Salesforce, and bugs get filed against them if not met.

### Best practices

- If a large number of focusable items are in a list, and there is content after the list a user needs to reach, some technique (such as a skip link) should be implemented to allow a user to skip the list, or the items should be rendered in a control which requires one tab stop, allowing the items to be navigated via the arrow keys.

### Testing protocol

1. Identify all content on the page that visually appears as a list, for example: items stacked vertically, bullets, numbers, or other visual list indicators.
2. In Chrome DevTools, inspect the list container and confirm it uses an appropriate element: `<ul>`, `<ol>`, `<dl>`, or an element with `role="list"`, `role="menu"`, `role="listbox"`, or another appropriate list-type ARIA `role`.
3. Confirm each item within the list has the appropriate list item `role`: `<li>` for `<ul>`/`<ol>`, `<dt>`/`<dd>` for `<dl>`, or `role="listitem"`, `role="menuitem"`, `role="option"` as appropriate.
4. In the Chrome DevTools Accessibility tab, confirm there are no unexpected elements between the list container and its list items in the accessibility tree (that is, no wrapper `<div>`s without `role="presentation"`).
5. Using a screen reader in browse mode, navigate to the list. The screen reader should announce the list and the number of items on entry. As you move through items, each item should be read in sequence.

### Example bugs

- Content is arranged in a visual list (items stacked vertically with bullets or numbers), but no semantic list roles define that list programmatically. For example, `<div>` or `<span>` elements styled with CSS bullet characters.
- The list contains wrapper elements (for example, `<div>` elements for styling) between the parent list element (`<ul>`) and the list items (`<li>`) that are not removed from the accessibility tree, causing the screen reader to mis-report the list item count or lose the list context.
- A description list (`<dl>`) is used but the `<dt>` and `<dd>` elements are not properly paired, resulting in term-definition relationships that are not conveyed to AT.

### Not a bug

- Lists contain a single item. As many things in Salesforce are dynamic, that list of one item may have several items in a different scenario. Even if it does not seem likely that there would ever be more than one item, a list with one item is still a list.
- Navigation menus implemented as lists (`<ul>` with `<li>` items inside a `<nav>` landmark). The list semantics are appropriate and expected here, even if announced as lists by some AT combinations.

### Techniques and bug fix recommendations

- Whenever possible, use native HTML list markup (rather than ARIA).
- If intermediate elements between `<ul>`/`<ol>` and `<li>` are needed for styling, add `role="presentation"` or `role="none"` to the intermediate elements to remove them from the accessibility tree.
- Do not apply `role="list"` to a `<div>` container unless you are intentionally replacing a native list element. Prefer native markup.

### Bug priority and impact levels

| **Impact level**                   | **Priority** | **Description**                                                                                                                                                         |
| ---------------------------------- | ------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Accessibility: Difficult to Finish | P2           | Content is arranged in a visual list but no semantic list roles define that list programmatically, preventing AT users from understanding list structure or item count. |
| Accessibility: Difficult to Finish | P2           | Intermediate wrapper elements between a list and its items are not removed from the accessibility tree, causing inaccurate item count announcements.                    |

## Other page structure and semantics

**note:** This section is a catch-all for all other visual relationships that do not fall under tables, group labels, headings, and lists. For example, a chat generally has the user's entries on the right side, and responses justified to the left. If the difference between the chats is not also somehow conveyed by screen readers, it is a failure of this SC.

### WCAG requirements

Information and relationships presented visually must also be conveyed programmatically or in text. This applies to any situation where visual presentation communicates meaning beyond the text content itself, including:

- Spatial position (left vs. right, top vs. bottom indicating sender vs. recipient, step number, hierarchy, and so on)
- Visual grouping (a card, a panel, a sidebar, a callout box that implies related content)
- Emphasis or importance (bold text, a callout, an alert box styled to draw attention)
- Semantic document structure (landmarks, regions, page sections)

### Salesforce Accessibility Standards

No additional requirements.

**note:** Salesforce Accessibility Standards are specific requirements that go beyond the WCAG guidelines, but are required at Salesforce, and bugs get filed against them if not met.

### Best practices

- Use ARIA landmark roles to identify major sections of the page (`<main>`, `<nav>`, `<aside>`, `<header>`, `<footer>`, `role="region"`). This allows screen reader users to jump directly to key areas.
- When the same landmark `role` appears more than once (for example, two `<nav>` elements), use `aria-label` or `aria-labelledby` to differentiate them (for example, "Primary navigation" and "Breadcrumb").
- Use `<strong>` and `<em>` for semantically meaningful emphasis, not purely for visual styling. These communicate importance and stress emphasis in the markup.
- When a visual indicator communicates state (for example, a required asterisk, an "active" tab highlight, a "warning" callout), make sure the same information is conveyed in text or programmatically via ARIA state attributes.

### Testing protocol

1. Survey the page visually for any information conveyed through layout, position, color, visual grouping, or other visual means that is not also present in text or semantic markup. Common areas to check: chat bubbles, step indicators, status badges, callout boxes, sidebars, and panels.
2. For each identified visual cue, verify using the Chrome DevTools Accessibility tree that the same relationship or meaning is exposed programmatically.
3. Using a screen reader in browse mode, navigate the full page and listen for cases where the logical reading order or announced structure does not reflect the visual layout. Note any missing context.
4. Check that major page regions are exposed as ARIA landmarks:
   - In NVDA or JAWS: press D to navigate by landmarks.
   - In VoiceOver (macOS): open the Rotor and select Landmarks.
5. Confirm all key regions (main content, navigation, complementary content) are reachable and correctly labeled.

### Example bugs

- A chat interface visually places user messages on the right and assistant messages on the left to indicate who sent each message, but there is no programmatic indication (for example, accessible name, visually hidden text, ARIA label) of the sender identity for AT users.
- A section of content is visually set apart as a callout or warning (different background color, bordered panel) but has no `role`, `aria-label`, or adjacent text to communicate its significance; AT reads it as plain content.

### Not a bug

- Visual decorations (purely aesthetic icons, dividers, background colors used for branding) that convey no information or relationship do not need programmatic equivalents.
- Color alone used to convey information is not evaluated here; that is covered under [1.4.1 Use of Color](https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/141-use-of-color.md).
- Text-based emphasis using `<strong>` or `<em>` is not required to be announced by all AT; not all screen readers convey emphasis by default. This SC is satisfied as long as the emphasis is present in the markup.

### Techniques and bug fix recommendations

- When visual position conveys information (for example, left/right indicating sender/recipient, column order indicating priority), add visually hidden text or use `aria-label` to expose that context programmatically to screen reader users. Do not rely on spatial position alone.
- Use `aria-required="true"` on required form fields, in addition to any visual indicator (such as an asterisk).
- Make sure all interactive element states communicated visually are also communicated via appropriate ARIA state attributes: `aria-selected`, `aria-checked`, `aria-pressed`, `aria-expanded`, `aria-disabled`, `aria-current`, and so on.
- For content that conveys status or importance through visual styling alone (callouts, banners, warnings), use adjacent descriptive text or ARIA attributes such as `role="status"` or `role="alert"` as appropriate to the urgency and nature of the content.

### Bug priority and impact levels

| **Impact level**                   | **Priority** | **Description**                                                                                                                                                                         |
| ---------------------------------- | ------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Accessibility: Task Blocking       | P1           | Visual information essential for task completion (for example, message sender identity, workflow step, record state) is conveyed only visually with no programmatic or text equivalent. |
| Accessibility: Difficult to Finish | P2           | Interactive element states (for example, selected, required, disabled, expanded) are communicated visually but not programmatically via ARIA state attributes.                          |

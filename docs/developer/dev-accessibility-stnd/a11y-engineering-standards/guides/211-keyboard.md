---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9055ea13ee244d53a7c20a17d69aed7f3e9425a43fe1024632a3f63def8344d2
title: 2.1.1 Keyboard (A)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/dev-accessibility-stnd/a11y-engineering-standards/guides/211-keyboard.md
canonical_url: https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/211-keyboard.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6d80d33b82ba2813dc3dbe4b0e1e4b4480caa3d3ad1249a1890412d36312e18b
---
# 2.1.1 Keyboard (A)

This criterion requires that interactive controls work with the keyboard alone, without requiring specific timings for keystrokes. This page describes the requirements, how to test them, and how to fix common bugs.

## Benefits

Many user groups need to access content and functionality with the keyboard alone. For example, people without use of hands or people with motor disabilities such as tremors can't use a pointing device like a mouse. In addition, people who are blind or have low vision often use a screen reader, which works with the keyboard to interact with content.

Many users also prefer the keyboard for speed, for example, during data entry.

## Requirements

**note:** WCAG applies to mobile and desktop, but these requirements and testing steps focus on desktop.

### WCAG requirements

Interactive controls must be accessible when using the keyboard alone (and when using the keyboard along with assistive technology such as a screen reader) without requiring specific timings for keystrokes. The exception is when the underlying function requires path-based movement.

### Salesforce Accessibility Standards

**note:** Salesforce Accessibility Standards are specific requirements that go beyond the WCAG guidelines. They are required at Salesforce, and teams file bugs when they aren't met.

Custom controls must follow established, user-expected HTML keyboard behavior wherever possible. For example, a custom checkbox must behave like an HTML checkbox.

Use these resources to build custom components with user-expected keyboard behavior:

- [Salesforce Lightning Design System (SLDS)](https://www.lightningdesignsystem.com/)
- [Developing a Keyboard Interface](https://www.w3.org/WAI/ARIA/apg/practices/keyboard-interface/)
- [ARIA Authoring Practices Guide (APG)](https://www.w3.org/WAI/ARIA/apg/)

In the APG, find the expected keyboard behavior for each pattern under the Keyboard Interaction heading. For an example, see the pattern for [Accordion](https://www.w3.org/WAI/ARIA/apg/patterns/accordion/).

## Testing protocol

**note:** On a Mac, enable keyboard accessibility settings before you test. See [Enabling Keyboard Accessibility on a Mac](https://dequeuniversity.com/mac/keyboard-access-mac).

To test on desktop:

1. Identify the interactive functionality on the page that is available with a mouse.
2. Use Tab to navigate forward through the interactive elements and Shift+Tab to navigate backward.
3. Some elements also use the arrow keys to navigate, including:
   - Radio button sets
   - Dropdown fields
   - Menus
   - Tab panels
4. When an interactive element has focus, press Enter or Space to activate it. If neither key activates the element, it's a bug, unless the element uses a specific keystroke described in the note after these steps.
5. If an interactive element isn't keyboard accessible, check whether the page has another keyboard-accessible control that provides the equivalent functionality. If it doesn't, it's a bug.

**note:** Some controls use specific keystrokes. If the steps above don't activate an element, see these resources for how it behaves:

- [SLDS: Data Table Keyboard Navigation](https://www.lightningdesignsystem.com/2e1ef8501/p/86f13a-data-table) describes how to use a keyboard to navigate Salesforce data tables. There are two keyboard navigation modes, Navigation Mode and Actionable Mode.
- The [ARIA Authoring Practices Guide (APG)](https://www.w3.org/WAI/ARIA/apg/) has examples and documentation of behavior for many custom components.
- The [W3Schools HTML tutorials](https://www.w3schools.com/html/default.asp) have many interactive examples of native HTML patterns that you can use with the keyboard to see how they behave.

## Example bugs

### Missing event handlers

A checkbox receives keyboard focus but can't be selected or deselected with the keyboard. It responds only to the mouse. The expected key is Space. To fix this bug, use native HTML checkboxes or add JavaScript handlers that respond to both a mouse click and the Space key.

### Tooltips that are only accessible through mouse hover

The screenshot in this example shows a **Valid Thru** field followed by an info icon that shows a tooltip when you hover over it. However, you can't open the tooltip with the keyboard.

Make the tooltip available on hover, keyboard focus, and click. For details, see the [SLDS Tooltips blueprint](https://www.lightningdesignsystem.com/2e1ef8501/p/532fc5-tooltip).

![Valid Thru field with an info icon whose tooltip appears only on mouse hover](https://developer.salesforce.com/docs/media/211-hover-content-not-keyboard-accessible.png '{"class": "image-md"}')

## Not a bug

- If an element isn't keyboard-interactive but another method provides the same function and is fully keyboard-accessible, it isn't a bug.
- If a date picker only selects a date, a text-based date field is a sufficient accessible alternative. This doesn't apply if the date picker offers other essential functionality, such as showing unavailable dates. In that case, the date picker must be keyboard-accessible.
- You can offer mouse input and other input methods in addition to the keyboard. The criterion requires only that interactive elements also work with the keyboard alone.
- Disabled controls don't need to be functional or in the tab order. It's not a bug if disabled controls aren't keyboard-accessible or keyboard-interactive. It's also not a bug if a disabled control is in the tab order, for example, if the `aria-disabled` attribute is used alone.
- Esc is strongly recommended and generally expected, but a modal dialog doesn't need to close with Esc if another keyboard-accessible control closes it.

## Techniques and recommended fixes

- Use native HTML elements wherever possible.
- Use `tabindex="0"` to make custom controls focusable with Tab.
- Use `tabindex="-1"` to make elements focusable with JavaScript but keep them out of the tab order.
- Avoid `tabindex` values of 1 or greater. They override the natural tab order and can cause focus order problems.
- When you implement JavaScript event handlers, support both keyboard and mouse input for all interactive controls.
- Make scrollable containers keyboard accessible. See [Scrollable region must have keyboard access](https://dequeuniversity.com/rules/axe/4.9/scrollable-region-focusable).

## Bug priority and impact levels

| Impact Level                 | Priority | Description                                                                              |
| ---------------------------- | -------- | ---------------------------------------------------------------------------------------- |
| Accessibility: Task Blocking | P1       | Interactive elements can be reached with a mouse but not with the keyboard.              |

## Resources

- Success Criterion: [2.1.1 Keyboard](https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html)
- Related success criterion: [2.1.2 No Keyboard Trap](https://www.w3.org/WAI/WCAG22/Understanding/no-keyboard-trap.html)
- Related success criterion: [2.4.7 Focus Visible](https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html)
- Deque University (requires login): [WCAG 2.2 Conformance Testing Methodology 2.1.1 Keyboard Navigation](https://dequeuniversity.com/class/wcag-2.2-conformance/wcag/a/wcag20a/2.1.1/2.1.1.a)
- [ARIA Authoring Practices Guide](https://www.w3.org/WAI/ARIA/apg/)
- WebAIM: [Keyboard Accessibility](https://webaim.org/techniques/keyboard/)

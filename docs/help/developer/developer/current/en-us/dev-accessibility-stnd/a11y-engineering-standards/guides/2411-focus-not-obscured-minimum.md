---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c6d0de9877c42da66a9da3ff4501913bf5317d255f0328541f24aa3d5fe7a6c7
title: 2.4.11 Focus Not Obscured (Minimum) (AA)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/dev-accessibility-stnd/a11y-engineering-standards/guides/2411-focus-not-obscured-minimum.md
canonical_url: https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/2411-focus-not-obscured-minimum.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7b2e9ba1e76ab88903ce62580cdfc65adf91c9b07fbf60e21c9b4200e82c38b6
---
# 2.4.11 Focus Not Obscured (Minimum) (AA)

Success Criterion (SC) 2.4.11 Focus Not Obscured (Minimum) requires that a component that receives keyboard focus is not completely hidden by other page content, such as overlays and sticky headers. This guide covers the requirements, best practices, testing steps, example bugs, and fixes.

## Benefits

Success Criterion (SC) 2.4.11 Focus Not Obscured benefits sighted keyboard-only users when content such as overlays or menus appears in front of interactive elements. If an interactive element hidden behind other content receives focus, it can visually hide where the user is in the tab order, which can cause them to lose track of which item they've focused on.

## Requirements

**note:** Although WCAG guidelines are applicable to mobile devices and desktop, these requirements and testing steps are mainly aimed at desktop environments.

### WCAG requirements

When a UI component receives keyboard focus, the component must not be completely hidden due to other page content. The focused item must be at least partially visible, or able to be revealed without moving keyboard focus.

**note:** It is strongly encouraged to make sure the focused item is as visible as possible (see the Best practices section).

Properly constructed modal dialogs are the exception to this SC, as they trap focus in the modal by design and do not allow the user to interact with content behind the modal. See [SLDS Modals (Accessibility)](https://www.lightningdesignsystem.com/2e1ef8501/p/01c12a-modals/b/464754) for more info.

### Salesforce Accessibility Standards

No additional requirements.

**note:** Salesforce Accessibility Standards are specific requirements that go beyond the WCAG guidelines, but are required at Salesforce, and bugs get filed against them if not met.

## Best practices

- For best usability, the focused element should be completely visible and unobscured even with the appearance of overlay content on the page.

**note:** Best practices are **strongly recommended** for new designs, features, or user stories, but bugs aren't filed against them.

## Testing protocol

1. Press the Tab key to move through all content in a page to the last focusable element.
2. From the last focusable element, use Shift+Tab to move backward through the page.
3. As each element is focused, make sure that some part of the element (no matter how small) is visible (not covered by things like sticky headers or footers or other popups or menus). If the focused element is completely hidden, it is a bug.
4. Open all items such as submenus, chat widgets, message panels, and so on. Determine if any focusable element is **fully obscured** by the newly opened content.
5. Use the arrow keys to scroll page content until the focused element is partially or completely visible.
6. Press the Esc key to dismiss the opened content.
7. If any focusable element is **fully obscured** by opened content, see if there is a method that brings the element back into view without having to move focus off the focused element, such as:

   - A shortcut key to toggle between the overlay content and content behind it
   - Using arrow keys to scroll the obscured element into view

   If no such method exists, it is a bug.

## Example bugs

- Cookie consent banner that covers controls allowing focus to go behind it before it is dismissed.
- Sticky headers covering focused elements while moving backward through controls with Shift+Tab.
- A submenu that covers other controls stays open when focus is moved away and cannot be dismissed while focus is on content behind it.
- A chat widget is opened automatically on the page and covers controls, or if it is opened by the user but not dismissible while focus is not on it, or content behind it is not able to be moved out from behind it (such as by using the arrow keys).
- A toggletip that covers other controls stays open when focus is moved away, but cannot be dismissed when focus is not on it.

## Not a bug

- A modal dialog that covers other content is exempt from this SC, as modals trap focus until the modal is dismissed, and therefore necessarily block content below the modal.
- The focused component may be **partially hidden** and still pass this SC as long as at least part of the control shows.
- If the focused component is obscured by something that is outside the page author's control, such as a window from another program that pops up, this SC does not apply.

## Techniques and bug fix recommendations

- Allow the user to dismiss content that overlays other content with a keyboard control such as Esc.
- Reposition page content so that scrolling page content with arrow keys can reveal the hidden component.
- Design the page so that additional content overlays do not cover any other content. Examples include (but are not limited to):
  - The content on the page behind the added content is responsive and is moved when a banner, chat widget, etc. opens.
  - All interactive content is placed on the page so that content opened on top will never cover it, for example a chat widget opens on the right, but all interactive content on the page below is to the left of the chat widget so it does not get covered.
- Put overlay content in a modal dialog, which is exempt from this SC.

## Bug priority and impact levels

| **Impact level**                   | **Priority** | **Description**                                                                                                                                    |
| ---------------------------------- | ------------ | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| Accessibility: Difficult to Finish | P2           | Interactive controls are completely obscured by other page content that is not easily dismissible without moving focus. (Modals are an exception.) |

## Resources

- Success Criterion: [Understanding SC 2.4.11: Focus Not Obscured (Minimum)](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html)
- Deque University (requires login): [WCAG 2.2 Conformance Testing, Detailed Methodology SC 2.4.11 Focus Not Obscured (Minimum)](https://dequeuniversity.com/class/wcag-2.2-conformance/wcag/aa/wcag22aa/2.4.11/)

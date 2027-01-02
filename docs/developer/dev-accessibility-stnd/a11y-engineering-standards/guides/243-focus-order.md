---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7078874532aa2a9552fe5c5ceec117916f639d4db34a410b5771adcfee65d944
title: 2.4.3 Focus Order (A)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/dev-accessibility-stnd/a11y-engineering-standards/guides/243-focus-order.md
canonical_url: https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/243-focus-order.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8ed95abb440989042c964e35eef0e7b1cc1bc374894d657eb8830a0514788a52
---
# 2.4.3 Focus Order (A)

The focus order for interactive page elements must be intuitive and follow a visually logical reading order, so that keyboard and screen reader users don't lose context. This guide covers the benefits, requirements, testing protocol, and bug fix recommendations for Success Criterion (SC) 2.4.3 Focus Order.

## Benefits

SC 2.4.3 Focus Order benefits many user groups, including:

- Sighted people who solely use the keyboard to interact with content (for example, with motor disabilities) and expect the keyboard focus order to follow a predictable order.
- Users who are blind or have low vision and use a screen reader, which works with the keyboard to interact with content. These users can become disoriented or lose context when the focus jumps unexpectedly on the page.
- Users who have low vision and use screen magnifiers can become disoriented when the focus jumps to an unexpected element, as the context of the control may be lost.

## Requirements

**note:** Although WCAG guidelines are applicable to mobile devices and desktop, these requirements and testing steps are mainly aimed at desktop environments.

### WCAG requirements

The focus order for interactive page elements must be intuitive and follow a visually logical reading order. (In most Western languages, the reading order of content is left-to-right, top-to-bottom.) This focus order must preserve meaning and operability.

A scenario that comes up often is focus management with modals. When a button or other element launches a modal dialog, after closing the modal, focus should return to the element that launched the dialog or to the next logical step.

### Salesforce Accessibility Standards

No additional requirements.

**note:** Salesforce Accessibility Standards are specific requirements that go beyond the WCAG guidelines, but are required at Salesforce, and bugs get filed against them if not met.

## Testing protocol

**note:** If you're keyboard testing on a Mac, you may need to enable keyboard accessibility settings first. See [Enabling Keyboard Accessibility on a Mac](https://dequeuniversity.com/mac/keyboard-access-mac).

### Testing tab focus order

1. Place your cursor in the URL bar to start. Then, press Tab on the keyboard to tab through the page.
2. Make sure the focus moves in a logical and predictable order through all interactive elements. If it doesn't, it's a bug.
3. If there are links that move focus within the page (such as skip links), activate them to make sure focus moves to a logical and predictable place within the context of the page. If focus doesn't move as expected, it's a bug.

### Testing focus order of interactive elements and added content

1. Use Tab to navigate to interactive elements.
2. Activate elements using Enter, Spacebar, or arrow keys.
3. If content changes, make sure the focus order of the new content is logical. If it isn't, it's a bug.
4. Continue tabbing unless focus is trapped.
5. Repeat for additional interactive functionality.

## Example bugs

- The focus order of interactive elements doesn't match the order in the DOM. This is often due to using CSS to visually reposition interactive elements.
- Keyboard focus is allowed to move to content behind a modal, or isn't placed in the modal dialog when it loads.
- Focus is lost when activating a control such as a hamburger menu or an accordion widget. Focus should remain on the activating element until the user moves focus.
- Non-interactive elements (such as a `<p>` tag) are in the tab order unnecessarily and receive keyboard focus unnecessarily, for example a `<p>` tag receiving focus because the author assumes a screen reader must be able to focus on the element to read it.

## Not a bug

- Under certain conditions, non-interactive elements may receive focus when it makes sense. For instance, when a modal dialog loads, focus may be placed on the heading to ensure it's read first by screen readers.
- Focus isn't required to move completely in a left-right, top-down reading order, so it's not always automatically a bug if focus isn't following this order. It is, however, required to follow a logical and predictable order. This may be evaluated on a case-by-case basis.

## Techniques and bug fix recommendations

- In general, follow the natural focus order in the DOM/rendered HTML. Use JavaScript for focus management only when necessary, for example with complex widgets or modal dialogs.
- Avoid using CSS alone to reposition elements visually. If it's necessary, make sure that the tab order remains intuitive and logical according to the language of the page.
- When creating custom controls, use `tabindex="0"` to allow elements to receive keyboard tab focus.
- Don't use `tabindex="0"` on non-interactive elements, as this will place them in the tab order unnecessarily.
- Using `tabindex="-1"` allows elements to receive programmatic focus via JavaScript, but not be included in the tab order. Use this, for example, when loading a modal and placing the focus on a non-interactive heading.
- A `tabindex` of 1 or greater explicitly defines the tab order, but should be avoided wherever possible as this can cause issues with focus order. Only use this when necessary, and make sure that the focus order remains visually intuitive.
- If a modal dialog is open, focus should be trapped in the dialog and should not move to the content behind the dialog until it's dismissed. See the [SLDS Global Focus Guidelines](https://www.lightningdesignsystem.com/2e1ef8501/p/38b949-guidelines/b/499c62) for instructions on dialog behavior.
- If a list has a "Show more" control that displays more information, take care to make sure focus is never lost when new information is added. See the [SLDS Global Focus Guidelines for displaying more items in a list](https://www.lightningdesignsystem.com/2e1ef8501/p/38b949-guidelines/t/9801e6d029).

## Bug priority and impact levels

| **Impact level**                   | **Priority** | **Description**                                                                                                                                                                                                                          |
| ---------------------------------- | ------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Accessibility: Task Blocking       | P1           | Focus order is structured in a way which completely prevents task completion.                                                                                                                                                            |
| Accessibility: Difficult to Finish | P2           | When focus is moved to aid in task completion, such as opening a modal, it should be returned to where it started, or the next logical step, once the modal closes.                                                                      |
| Accessibility: Difficult to Finish | P2           | Focus order follows an illogical order which may be confusing, but does not prevent task completion.                                                                                                                                     |
| Accessibility: Difficult to Finish | P2           | When a component that has focus on the page is removed (such as when deleting a pill, or a row in a table), focus is moved to the beginning of the page or somewhere unexpected, rather than returned to a logical spot in the workflow. |

## Resources

- Success Criterion: [2.4.3 Focus Order](https://www.w3.org/WAI/WCAG22/Understanding/focus-order.html)
- Deque University (requires login): [WCAG 2.2 Conformance Testing Methodology 2.4.3a Focus Order](https://dequeuniversity.com/class/wcag-2.2-conformance/wcag/a/wcag20a/2.4.3/2.4.3.a)
- [SLDS Global Focus Guidelines](https://www.lightningdesignsystem.com/2e1ef8501/p/38b949-guidelines/b/499c62)

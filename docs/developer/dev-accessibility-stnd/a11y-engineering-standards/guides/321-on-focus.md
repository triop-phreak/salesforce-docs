---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e7c5ae89cd7977b580b26ac4ec21f59903b7c7fa02b126d36e1018cb7cec3dd4
title: 3.2.1 On Focus (A)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/dev-accessibility-stnd/a11y-engineering-standards/guides/321-on-focus.md
canonical_url: https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/321-on-focus.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d26573ca44e6d22e66b964726e227a005b973357c1fe70ec32a5237d2716b542
---
# 3.2.1 On Focus (A)

Success Criterion (SC) 3.2.1 On Focus requires that moving keyboard focus to an interactive element does not cause an unexpected change of context. This guide explains the requirement, how to test it, and how to fix bugs.

## Benefits

SC 3.2.1 On Focus specifically deals with unexpected changes that occur when the user moves keyboard focus to an interactive element. [SC 3.2.2 On Input](https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/322-on-input.md) is similar, but it deals with unexpected changes that occur when the user enters data into a field.

This SC benefits people with visual disabilities, cognitive limitations, and motor impairments by reducing the chance that context changes unexpectedly when interacting with web content. Sudden changes in context can cause disorientation and distract users from the task they're completing. For example, for a blind screen reader user, moving their keyboard focus to a completely different context often moves their virtual cursor back to the top of the DOM, which can cause them to have to re-navigate the entire DOM to determine their context.

## Requirements

**note:** Although WCAG guidelines are applicable to mobile devices and desktop, these requirements and testing steps are mainly aimed at desktop environments.

### WCAG requirements

When any user interface component receives focus, it does not initiate a change of context.

**Change of context:** A major change in the page's content or the user's focus that can disorient users who are unable to view the entire page at once, for example, blind screen reader users or users with low vision who use zoom or magnification.

Examples of a change of context on focus include:

- Content changes that change the meaning of the current screen, such as moving to the next step in a process when a button receives focus
- Change of user agent or viewport, for example launching a new window or dialog
- Change of focus

**note:** A change of context is not the same as a change in content. For example, if the user moves focus to a new tab in a tabpanel and changes the tabpanel's content that way, this is not a bug because it's an expected change of content rather than context.

#### Interaction examples

| **Action**                  | **Result**                                                                          | **Pass/Fail status for 3.2.1**                                                             |
| --------------------------- | ----------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| User tabs to a link.        | A tooltip describing the link appears automatically.                                | PASS: This is a minor content change and has not changed the context of where the user is. |
| User tabs to a "Help" icon. | A new window opens with help documentation when the icon gets focus.                | FAIL: This is an unexpected context change not initiated by the user.                      |
| User tabs to a form field.  | The page scrolls automatically to the bottom of the page when the field gets focus. | FAIL: This is an unexpected change in viewport.                                            |

### Salesforce Accessibility Standards

No additional requirements.

**note:** Salesforce Accessibility Standards are specific requirements that go beyond the WCAG guidelines, but are required at Salesforce, and bugs get filed against them if not met.

## Testing protocol

1. Use a keyboard to tab through all the interactive components on the page.
2. Make sure no unexpected context changes occur when any element receives keyboard focus. If an unexpected context change occurs, it is a bug.

## Example bugs

- A form is submitted automatically when a button receives focus.
- A form is submitted automatically when an option is selected in a `<select>` list.
- A modal dialog opens automatically when a button receives focus.
- A new window opens when an element receives focus.
- Focus gets immediately moved to a different element when another element receives focus.
- The content of the page changes entirely (such as in a single-page application) when a button receives focus.

## Not a bug

- It is not a bug if there is a minor change in content that does not change the user's context on the page, for example a help tooltip that automatically appears when tabbing to a form field.

## Techniques and bug fix recommendations

- Make sure any change in context is initiated by the user, for example activating a button when pressing Enter rather than when the button receives focus.

## Bug priority and impact levels

| **Impact level**                   | **Priority** | **Description**                                                                       |
| ---------------------------------- | ------------ | ------------------------------------------------------------------------------------- |
| Accessibility: Difficult to Finish | P2           | The user encounters an unexpected change of context when a UI element receives focus. |

## Resources

- Success Criterion: [3.2.1 On Focus](https://www.w3.org/WAI/WCAG22/Understanding/on-focus.html)
- Deque University (requires login): [WCAG 2.2 Conformance Testing Methodology SC 3.2.1 On Focus](https://dequeuniversity.com/class/wcag-conformance/interpreting/wcag/a/3.2.1/)

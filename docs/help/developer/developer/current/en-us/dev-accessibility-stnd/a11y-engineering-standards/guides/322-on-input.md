---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 811caf6fb88bfec5df7cdb52546494d7e90cc9dbe17c2cdb0b1d5772704a40bf
title: 3.2.2 On Input (A)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/dev-accessibility-stnd/a11y-engineering-standards/guides/322-on-input.md
canonical_url: https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/322-on-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4c9dc9f936e512b119ee90694c21a7017780d73a20bc24ce965c966cf9258557
---
# 3.2.2 On Input (A)

This guide covers the requirements, testing protocol, and bug priority for Success Criterion (SC) 3.2.2 On Input, which prevents unexpected changes of context when a user changes the setting of a user interface component.

## Benefits

Success Criterion (SC) 3.2.2 On Input specifically deals with unexpected changes that occur when the user enters data into a field. ([SC 3.2.1 On Focus](https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/321-on-focus.md) is similar, but deals with unexpected changes that occur when the user puts keyboard focus onto an element.)

This SC benefits people with visual disabilities, cognitive limitations, and motor impairments by reducing the chance that context changes unexpectedly when interacting with web content. Sudden changes in context can cause disorientation and distract users from the task they're completing. For example, for a blind screen reader user, moving their keyboard focus to a completely different context often moves their virtual cursor back to the top of the DOM, which can cause them to have to re-navigate the entire DOM to determine their context.

## Requirements

**note:** Although WCAG guidelines are applicable to mobile devices and desktop, these requirements and testing steps are mainly aimed at desktop environments.

### WCAG requirements

Changing the setting of any user interface component does not automatically cause a change of context unless the user has been advised of the behavior ahead of time. Changing the setting of UI components can include, but is not limited to:

- Checking a box
- Entering text in a field
- Switching between radio button options

**Change of context:** A major change in the page's content or the user's focus that can disorient users who are unable to view the entire page at once, for example, blind screen reader users or users with low vision who use zoom or magnification.

Examples of changes of context on input include:

- Content changes that change the meaning of the current screen, such as moving to the next step in a process as soon as the user enters text in a field
- Change of user agent or viewport, for example launching a new window or dialog
- Change of focus

**note:** A change of context is not the same as a change in content. For example, if the user selected an "Other" checkbox and a new text field appeared, this is not a bug because it's a change in content.

#### Interaction examples

| **Action**                                                           | **Result**                                        | **Pass/Fail status for 3.2.2**                                                             |
| -------------------------------------------------------------------- | ------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| User mistakenly enters a phone number in an email field.             | A validation error appears under the email field. | PASS: This is a minor content change and has not changed the context of where the user is. |
| The user checks an "Accept terms and conditions" checkbox in a form. | The form is submitted.                            | FAIL: This is an unexpected context change not initiated by the user.                      |

### Salesforce Accessibility Standards

No additional requirements.

**note:** Salesforce Accessibility Standards are specific requirements that go beyond the WCAG guidelines, but are required at Salesforce, and bugs get filed against them if not met.

## Testing protocol

1. Identify all the interactive elements on the page.
2. Make sure no unexpected context changes occur when changing input in a field or control. If an unexpected context change occurs, it is a bug.
3. If the user is notified ahead of time (for example, with help text) that a change in context occurs, it is not unexpected and is not a bug.

## Example bugs

- Filling out a form field takes the user to a new page.
- Keyboard focus is automatically moved to the next field after the user has entered input into a field.

## Not a bug

- Progressive disclosure (that is, a form that adds fields as the user fills it out) is not a bug, because content is changing but not context.
- Search results that change as the user types are not a bug as long as keyboard focus remains in the search field as results are changing.

## Techniques and bug fix recommendations

- Make sure major changes in context are only initiated by the user and not when the user changes the input of a field.

## Bug priority and impact levels

| **Impact level**                   | **Priority** | **Description**                                                                       |
| ---------------------------------- | ------------ | ------------------------------------------------------------------------------------- |
| Accessibility: Difficult to Finish | P2           | The user encounters an unexpected change of context when a UI element receives input. |

## Resources

- Success Criterion: [3.2.2 On Input](https://www.w3.org/WAI/WCAG22/Understanding/on-input.html)
- Deque University (requires login): [WCAG 2.2 Conformance Testing Methodology SC 3.2.2 On Input](https://dequeuniversity.com/class/wcag-conformance/interpreting/wcag/a/3.2.2/)

---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8d92f47e9a303fca31c1144a4c47d67d683ac8210fd7f818a8f28f7c2d7824ac
title: 2.1.2 No Keyboard Trap (A)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/dev-accessibility-stnd/a11y-engineering-standards/guides/212-no-keyboard-trap.md
canonical_url: https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/212-no-keyboard-trap.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8d4071141b1a942f1ade42ed266239846c4244e2a768fca918ffbf963005b3e4
---
# 2.1.2 No Keyboard Trap (A)

Success Criterion (SC) 2.1.2 No Keyboard Trap requires that keyboard users can always move focus away from a component using only the keyboard. This guide covers the requirements, testing protocol, example bugs, and bug priority for this SC.

## Benefits

Success Criterion (SC) 2.1.2 No Keyboard Trap benefits users who use a keyboard instead of a mouse to navigate the web. These users include sighted keyboard-only users, such as users with motor disabilities, and screen reader users with visual disabilities. This SC requires that keyboard focus isn't trapped in one spot and that users can use the keyboard to move away from a focused element.

## Requirements

**note:** Although WCAG guidelines apply to mobile devices and desktop, these requirements and testing steps are mainly aimed at desktop environments.

### WCAG requirements

If a user can use the keyboard to move focus to a component, the user must also be able to move focus away from it using only the keyboard. If a non-standard key or method is needed to move the focus, the user must be informed of how to do so.

### Salesforce Accessibility Standards

No additional requirements.

**note:** Salesforce Accessibility Standards are specific requirements that go beyond the WCAG guidelines. Salesforce requires them, and bugs are filed against them if they aren't met.

## Testing protocol

1. Press only the Tab key to move through all interactive elements on the page.
2. Press Shift+Tab to move through all interactive elements in reverse.
3. If Tab or Shift+Tab doesn't work, try these keys:
   - Enter, Spacebar, Esc
   - Arrow keys
4. Verify that keyboard focus never gets trapped or stuck on any component or within a loop.
   - If keyboard focus does get trapped, make sure instructions are provided to users for moving focus away.
   - If keyboard focus gets trapped and no instructions are provided to users for moving focus away, it's a bug.

## Example bugs

- Keyboard focus gets stuck on an element, and the user can't move away.
- Focus gets trapped in an infinite loading or scrolling loop, and the user can't leave.
- An embedded object, such as a map or video player, traps focus.

## Not a bug

- Keyboard focus must not go behind a modal dialog. If keyboard focus is trapped within a modal dialog, this isn't a bug and is working as intended, as long as there's a keyboard-accessible way to close the dialog (such as a keyboard-accessible Close button).

## Techniques and bug fix recommendations

- Make sure keyboard focus does not get trapped at any point on the page.

## Bug priority and impact levels

| **Impact level**             | **Priority** | **Description**                                              |
| ---------------------------- | ------------ | ------------------------------------------------------------ |
| Accessibility: Task Blocking | P1           | Keyboard focus is locked or trapped inside any page element. |

## Resources

- Success Criterion: [2.1.2 No Keyboard Trap](https://www.w3.org/WAI/WCAG22/Understanding/no-keyboard-trap.html)
- Deque University (requires login): [WCAG 2.2 Conformance Testing Methodology SC 2.1.2 No Keyboard Trap](https://dequeuniversity.com/class/wcag-conformance/interpreting/wcag/a/2.1.2/)

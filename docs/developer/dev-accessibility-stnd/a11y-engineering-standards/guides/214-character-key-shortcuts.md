---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f7812a0bb6c3c7ba601506f9884fdc2fc89955dc9e189401189dce8d0fc990e6
title: 2.1.4 Character Key Shortcuts (A)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/dev-accessibility-stnd/a11y-engineering-standards/guides/214-character-key-shortcuts.md
canonical_url: https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/214-character-key-shortcuts.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2360e65eec9f6d82c5bc8d9b6b513ddc391ea312e2781df2ace02e988d8e1c79
---
# 2.1.4 Character Key Shortcuts (A)

Success Criterion (SC) 2.1.4 Character Key Shortcuts reduces accidental activation of single-character keyboard shortcuts. This guide covers the requirements, testing protocol, example bugs, and bug priority for this SC.

## Benefits

Success Criterion (SC) 2.1.4 Character Key Shortcuts is meant to reduce accidental activation of single-character keyboard shortcuts. It primarily benefits users who use the keyboard to interact with content online, and those who use voice dictation software.

## Requirements

**note:** Although WCAG guidelines apply to mobile devices and desktop, these requirements and testing steps are mainly aimed at desktop environments.

### WCAG requirements

If a keyboard shortcut is implemented using only letter (uppercase and lowercase), punctuation, number, or symbol characters, then at least one of the following must be true:

1. The shortcut can be turned off.
2. The shortcut can be remapped to include one or more non-printable keyboard keys (such as Ctrl/Cmd, Alt).
3. The keyboard shortcut that triggers a UI component is only active when that component has focus.

### Salesforce Accessibility Standards

No additional requirements.

**note:** Salesforce Accessibility Standards are specific requirements that go beyond the WCAG guidelines. Salesforce requires them, and bugs are filed against them if they aren't met.

## Testing protocol

**note:** You can find global "disable" settings in Salesforce Setup. Go to the Help menu and select keyboard shortcuts.

If you know for sure there are no custom or non-standard single-character shortcuts in the functionality you are testing, you can skip testing. Otherwise:

1. Because single-character shortcuts can be difficult to discover, check any online Help documentation or ask the product team to find any keyboard shortcuts in the product being tested.
2. Review the list of shortcuts and determine if any shortcuts can be triggered by typing only one printable character (uppercase letter, lowercase letter, punctuation, number, or symbol character).
3. If a single-character shortcut exists, at least one of the following must be true:
   - The shortcut can be turned off.
   - The shortcut can be remapped to include one or more non-printable keyboard keys (such as Ctrl/Cmd, Alt).
   - The keyboard shortcut that triggers a UI component is only active when that component has focus.
4. If none of the above is true, it's a bug.

## Example bugs

- A single-character keyboard shortcut exists, but there's no way to turn off or remap it.

## Not a bug

- This SC doesn't apply when focus is in a text input, textarea, or any component where the user is intentionally typing a string of characters.
- Keyboard shortcuts that use more than one key (for example, Alt+L) are exempt from this SC.
- This SC also doesn't apply to non-character keyboard shortcuts, such as F6.

## Techniques and bug fix recommendations

- Add a method to disable or remap single-character shortcuts.
- Add keyboard shortcuts for an element only when that element has focus.
- Make sure keyboard shortcuts don't rely on a single character key.

## Bug priority and impact levels

| **Impact level**              | **Priority** | **Description**                                                                                                                                                                            |
| ----------------------------- | ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Accessibility: Limited Impact | P3           | Single-character key shortcuts exist that cannot be remapped or disabled, or do not function only when an element has keyboard focus.                                                      |
| Accessibility: Task Blocking  | P1           | Single-character key shortcuts exist **for destructive functionality** (such as deleting) that cannot be remapped or disabled, or do not function only when an element has keyboard focus. |

## Resources

- Success Criterion: [2.1.4 Character Key Shortcuts](https://www.w3.org/WAI/WCAG22/Understanding/character-key-shortcuts.html)
- Deque University (requires login): [WCAG 2.2 Conformance Testing Methodology SC 2.1.4 Character Key Shortcuts](https://dequeuniversity.com/class/wcag-2.2-conformance/wcag/a/wcag21a/2.1.4/)

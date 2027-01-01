---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 48a7cfdba00def5174bb2b3a0a2bb700c45329ae8b20d7aaf294ed37bc74b238
title: 2.5.3 Label in Name (A)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/dev-accessibility-stnd/a11y-engineering-standards/guides/253-label-in-name.md
canonical_url: https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/253-label-in-name.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 81e6771b4253b11aa4c85ae49f444d03046dae37ea939e904a0b16192ff9cb18
---
# 2.5.3 Label in Name (A)

Success Criterion (SC) 2.5.3 Label in Name requires that the accessible (programmatic) name of a control contain its visible text label. This guide explains the requirement, how to test it, and how to fix bugs.

## Benefits

When visible text labels, such as those associated with interactive components like links, buttons, menus, and form fields, are the same as their accessible (programmatic) name, users of speech input software can interact with those controls by speaking the visible label. If the accessible name differs from the visible label, the speech commands may not work as expected and potentially block users' ability to activate controls.

## Requirements

**note:** Although WCAG guidelines are applicable to mobile devices and desktop, these requirements and testing steps are mainly aimed at desktop environments.

### WCAG requirements

- For user interface components with labels that include text or images of text, the (programmatic) name contains the text that is presented visually.
- **Note:** The accessible name can contain more words than are in the visible label as long as the visible label is included in the accessible name in the same order.
  - For example, if the visible label for a button is "Submit" and the accessible name is "Submit Form," this passes because the visible label "Submit" is included within the accessible name "Submit Form."

#### Definitions

- **Label:** The visible text or image of text associated with a control.
- **Name:** The accessible name is the programmatic value of a control.

#### Identify label text for components

Generally, the label for user interface components is the text string next to or adjacent to the component. Common positioning for left-to-right languages is:

- Immediately to the left of comboboxes, dropdown lists, text inputs, and other widgets (or in the absence of left-side labels, immediately above and aligned with the left edge of each input)
- Immediately to the right of checkboxes and radio buttons
- Inside buttons and tabs or immediately below icons serving as buttons

#### Symbolic text labels

For the purposes of this SC, text should not be considered a visible label if it is used in a symbolic manner, rather than directly expressing something in human language.

For example, [1.4.5 Images of Text](https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/145-images-of-text.md) describes considerations for "symbolic text characters." In the following screenshot example from the [WCAG Understanding document](https://www.w3.org/WAI/WCAG21/Understanding/images-of-text.html), "B," "I," and "ABC" appear on icons in a text editor, where they are meant to symbolize the functions for Bold, Italics, and Spell Check. In this case, the accessible name should be the function the button serves (for example, "Spell check" or "Check spelling"), not the visible symbolic characters.

![Icons for transforming text, including heading, bold, italic, quote, code, and link, along with icons for ordered and unordered lists and other controls](https://developer.salesforce.com/docs/media/253-text-formatting-toolbar-icons.png)

Similarly, an "X" symbol, commonly used for a close button, should have an accessible name like "Close" for clarity rather than an accessible name of "X."

### Salesforce Accessibility Standards

No additional requirements.

**note:** Salesforce Accessibility Standards are specific requirements that go beyond the WCAG guidelines, but are required at Salesforce, and bugs get filed against them if not met.

## Best practices

- The accessible name and the visible label should match exactly. This will limit the possibility of confusion when interacting with controls.
- If the visible label is only part of the accessible name, it is best to have the visible label be at the beginning of the accessible name. For example:
  - **Visible label:** Search
  - **Accessible name:** Search Salesforce (rather than "Select to Search Salesforce," which does not have "Search" first)

**note:** Best practices are **strongly recommended** for new designs, features, or user stories, but bugs aren't filed against them.

## Testing protocol

### Testing notes

- This SC only applies to controls that have a visible text or image of text label.
- If placeholder text is the only visible label, the placeholder text is considered the field's visible label for the purposes of this SC.
  - **Note:** Using placeholder text alone as a label is a violation of [3.3.2 Labels or Instructions](https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/332-labels-or-instructions.md) and is not recommended.

### Inspector/accessibility tree method

1. In Chrome, locate the interactive element you want to inspect and right-click it. Select **Inspect** (see the screenshot that follows for an example).
2. In the **Elements** tab, select the **Accessibility** sub-tab.
3. Compare the accessible name to the visible text or image of text and make sure the visible label is either:

   - An exact match with the accessible name, or
   - Contained within the accessible name (as a complete string)

   If the visible label is not present in the accessible name, it is a bug.

![Screenshot indicating how to use the Chrome inspector tool to view the accessibility tree](https://developer.salesforce.com/docs/media/253-chrome-accessibility-tree.png)

## Example bugs

- The visible label and the accessible name are entirely different. For example, the visible label is "Submit" and the accessible name is "Save."
- If a user interface component has a visible label but lacks an accessible name (a failure of [4.1.2 Name, Role, Value](https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/412-name-role-value.md)), it is also a failure of this SC because the visible label is not in the accessible name.
- The visible label is partially included in the accessible name but does not contain a match that is part of the complete string. For example:
  - The visible label is "Save / Continue" and the accessible name is "Save and Continue."
  - The complete visible label string "Save / Continue," including the slash (/), is not in the accessible name.
  - This would, however, pass if the visible label were just "Save" since the complete string "Save" would be included in the accessible name "Save and Continue."

## Not a bug

- The visible label is not identical to the accessible name, but is contained as a complete string within the accessible name (Label in Name).
  - **Example 1:** The visible label is "Send" and the accessible name is "Send Mail."
  - **Example 2:** The visible label is "Upload Files" and the accessible name does not match; it is "Upload files related to Case 17375." This is not a bug because the entire string of the visible label is included in the name.
- The visible label displays a symbol, such as "X" representing a "close" button. However, the accessible name is "Close."

## Techniques and bug fix recommendations

- Make sure the visible label matches the accessible name exactly, or that the visible label's string is entirely contained in the accessible name.

## Bug priority and impact levels

| **Impact level**                   | **Priority** | **Description**                                      |
| ---------------------------------- | ------------ | ---------------------------------------------------- |
| Accessibility: Difficult to Finish | P2           | Control's visual label is not in its accessible name |

## Resources

- Success Criterion: [2.5.3 - Label in Name](https://www.w3.org/WAI/WCAG22/quickref/?versions=2.1#label-in-name)
- Deque University (requires login): [WCAG 2.2 Conformance Testing Methodology SC 2.5.3 Label in Name](https://dequeuniversity.com/class/wcag-2.2-conformance/wcag/a/wcag21a/2.5.3/)

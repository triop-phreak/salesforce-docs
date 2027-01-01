---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 294183b6e06c774d4b60779aa067904ee6931d7cb60dda2a945dcd0ea44d2435
title: 2.4.6 Headings and Labels (AA)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/dev-accessibility-stnd/a11y-engineering-standards/guides/246-headings-and-labels.md
canonical_url: https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/246-headings-and-labels.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 55bc0aa99a6b0ee1703bdfce6f4f3e00e235f39bff906460120cfdb805ca8dfe
---
# 2.4.6 Headings and Labels (AA)

If headings and labels exist on a page, they must clearly describe the topic or purpose of the content they identify. This guide covers the benefits, requirements, testing protocol, and bug fix recommendations for Success Criterion (SC) 2.4.6 Headings and Labels.

## Benefits

SC 2.4.6 Headings and Labels benefits all users, particularly those with visual or cognitive disabilities, by requiring that any headings or labels used to identify content are clear and descriptive. With descriptive labels, users are better able to navigate and understand content.

## Requirements

**note:** Although WCAG guidelines are applicable to mobile devices and desktop, these requirements and testing steps are mainly aimed at desktop environments.

### WCAG requirements

If headings and labels exist on the page, they clearly describe the topic or purpose.

**note:** This SC doesn't require the use of headings and labels. If there are none on the page, this SC doesn't apply. It only states that if headings and labels exist, they must be descriptive. If labels or instructions are missing where needed, it's a failure of [3.3.2 Labels or Instructions](https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/332-labels-or-instructions.md) rather than this SC.

SC 2.4.6 is a content check (as opposed to a programmatic failure check) to ensure labeling makes sense for all users. Programmatic failures of labeling that primarily affect assistive technology users (such as screen reader users) fall under other SCs, such as:

- [4.1.2 Name, Role, Value](https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/412-name-role-value.md) (requires accessible names for controls)
- [1.3.1 Info & Relationships](https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/131-info-relationships.md) (discusses semantic markup and association of labels to elements)
- [3.3.2 Labels or Instructions](https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/332-labels-or-instructions.md) (mandates labels for form fields)

### Salesforce Accessibility Standards

No additional requirements.

**note:** Salesforce Accessibility Standards are specific requirements that go beyond the WCAG guidelines, but are required at Salesforce, and bugs get filed against them if not met.

## Testing protocol

This SC can be subjective, but a general rule of thumb is that if users can predict what information is in a section, or what data should be entered into a field, then it's descriptive enough.

### Testing headings

1. Identify all text on the screen that functions as a heading (that is, introduces a section of content).
2. Make sure the wording of each heading provides a clear description of what is in that section, and helps users understand how the page's content is organized. If a heading is vague or doesn't describe the section's content, it's a bug.

### Testing labels

1. Identify controls with labels, including form fields and buttons, and verify that the label clearly describes the purpose of the control. If a label is vague or doesn't describe the control's purpose, it's a bug.
2. Look for controls or interactive components that are used repeatedly. These might need to provide additional information beyond what is provided visually. For example, multiple "delete" or "purchase" buttons will need additional information about what is being deleted or purchased.
3. Confirm that the label (accessible name) has additional context to sufficiently describe the purpose of the control. Options include:

   - A preceding heading
   - The accessible name
   - An accessible description (for example, `aria-describedby`)
   - A programmatically associated table row/column header
   - A legend, if it's in a fieldset
   - The accessible name of a semantic grouping if it's in an HTML sectioning element or ARIA landmark
   - The accessible name of a `<video>` element if it's a control in a video element

   If the control has a generic label and none of the above programmatic context is present, it's a bug.

## Example bugs

- A form field has an unclear or vague label, for example "Number" rather than "Number of Guests"
- Two fields on the same page have the identical label "Date" rather than "Start Date" and "End Date"
- A heading doesn't provide enough context for the user to understand that section's content, for example "Section 1" instead of "Initial setup instructions"
- A Flow screen has input labels of `Var_Account_Name_Input` instead of something better understandable by humans such as "Account Name."
- A "Clone Record" modal has two sections labeled "System Information" rather than "Source System Information" and "Target System Information"

## Not a bug

- This SC doesn't require labels or headings of a specific length. As long as the label is clear and understandable, it's sufficient, for example "Search" and not "Search this site for other pages"
- If there are repeated control names, for example multiple "Read more" or "Click here," it's not a bug if each control has sufficient programmatic context to understand and differentiate the control name.
- When the context of the control provided by programmatic context gives sufficient information to understand the control, this is sufficient to pass this SC. Examples of programmatic context include:
  - A preceding heading
  - The accessible name
  - An accessible description (for example, `aria-describedby`)
  - A programmatically associated table row/column header
  - A legend, if it's in a fieldset
  - The accessible name of a semantic grouping if it's in an HTML sectioning element or ARIA landmark
  - The accessible name of a `<video>` element if it's a control in a video element

## Techniques and bug fix recommendations

- Make sure fields with similar purpose are distinctly labeled, for example "Home Address" and "Billing Address" rather than just "Address" for two separate fields.
- Manually enter labels in functionality such as Flow Builder, so that the variable name doesn't serve as the label.

## Bug priority and impact levels

| **Impact level**                   | **Priority** | **Description**                                                                                                                    |
| ---------------------------------- | ------------ | ---------------------------------------------------------------------------------------------------------------------------------- |
| Accessibility: Difficult to Finish | P2           | The text used in headings or labels does not accurately or adequately describe the topic or purpose of the content they introduce. |

## Resources

- Success Criterion: [2.4.6 Headings and Labels](https://www.w3.org/WAI/WCAG22/Understanding/headings-and-labels.html)
- Deque University (requires login): [WCAG 2.2 Conformance Testing Methodology SC 2.4.6 Headings and Labels](https://dequeuniversity.com/class/wcag-conformance/interpreting/wcag/aa/2.4.6/)

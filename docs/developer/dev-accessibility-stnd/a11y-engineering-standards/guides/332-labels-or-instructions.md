---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aa2e839aa7294c00f8b98d66fbdf13c907da370fd4c90b002ceb3320eb794bb8
title: 3.3.2 Labels or Instructions (A)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/dev-accessibility-stnd/a11y-engineering-standards/guides/332-labels-or-instructions.md
canonical_url: https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/332-labels-or-instructions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d8228d496604f6d1d2dd19a2df7935b7dc3af84e6b08e606e398fda415bcbb5f
---
# 3.3.2 Labels or Instructions (A)

This guide covers the requirements, testing protocol, and bug priority for Success Criterion (SC) 3.3.2 Labels or Instructions, which requires that labels or instructions are provided so users know what is expected when input is required on a form.

## Benefits

Success Criterion (SC) 3.3.2 Labels or Instructions benefits all users, particularly those with cognitive or learning disabilities who may rely on explicit instructions to fill out a form, or users with motor issues using keyboards or other navigation devices like a switch control who benefit from not having to navigate multiple times through a form to fix errors.

## Requirements

**note:** Although WCAG guidelines are applicable to mobile devices and desktop, these requirements and testing steps are mainly aimed at desktop environments.

### WCAG requirements

When user input is required on a form, labels or instructions are provided so users know what is expected:

- Labels for individual fields and groups of related form fields (such as a checkbox or radio group) must be visible.
- Required fields must be identified.
- Placeholder text alone cannot be the only method of providing labels or instructions, because placeholder text is not persistent—it disappears when input is entered into a field.
- Labels for individual checkbox or radio options must be visible, with the exception of implied Select All checkboxes (at the top of datatables). See screenshot below.

![Grid with implied select all checkbox that has no visible text label](https://developer.salesforce.com/docs/media/332-select-all-checkbox-without-text-label.png)

**Notes:**

- This SC requires that controls have labels or instructions, but does not cover whether those labels are sufficiently clear/descriptive. ([SC 2.4.6 Headings and Labels](https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/246-headings-and-labels.md) is the SC that covers that.)
- This particular SC does not require that visible labels or instructions are programmatically associated with their form field, and these bugs should not be marked under 3.3.2. That is, however, a requirement under [SC 1.3.1 Info & Relationships](https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/131-info-relationships.md).

### Salesforce Accessibility Standards

- Labels or instructions must specify data formats for data entry fields, especially for unusual formats or specific input rules. (For example, MM/DD/YYYY for a date field if that is the only possible input.)
  - If a field can take multiple formats as a UX feature, there is no need to overwhelm the user with multiple examples/instructions.

**note:** Salesforce Accessibility Standards are specific requirements that go beyond the WCAG guidelines, but are required at Salesforce, and bugs get filed against them if not met.

## Best practices

- Instructions should visually appear next to the form field (for example, above, below, alongside, or in the field label) as opposed to elsewhere on the page (like at the beginning).
- Don't hard-code instructions that the customer should be able to change. If you provide default instructions in a label or help text, the customer should be able to change it. This is because of different customer data requirements.
- When using an asterisk to visually mark something as required, also include a legend at the top of the page to explain it, for example: \* = required

**note:** Best practices are **strongly recommended** for new designs, features, or user stories, but bugs aren't filed against them.

## Testing protocol

### Visible labels on fields

Desktop testing instructions:

1. Identify all form fields on the page that take user input, including but not limited to:
   - Text boxes
   - Radio buttons (each individual radio button option must be labeled, in addition to the entire fieldset)
   - Checkboxes (like radio buttons, each checkbox option requires its own individual visible label)
   - Submit buttons
2. Verify that every form field has a visible label. If any form field does not have a visible label, it is a bug.

Exceptions:

- A chat panel or agent panel input field does not require a visible text label, and in fact a visible text label is best omitted for this field. The understood/implied purpose of any chat widget is to send messages; in addition, the send icon (for example, a paper plane) would be enough to give a visible signal of the field's purpose. Again, make sure there is an appropriate text alternative for screen reader users.
- A search field does not require a visible text label as long as there is a spyglass icon, because this is a known pattern.
- A dropdown menu that limits the scope of a search does not require a visible label.

### Instructions on fields

1. Identify all form fields on the page that take user input.
2. Verify that at least one of the following is true:
   - Essential text labels or instructions are available for the form, set of fields, or a field.
   - If a label or instruction is provided by a non-text element (for example, an image), the non-text content has an accurate text alternative.
3. Verify that a screen reader can read the instructions. Make sure the instructions are consistent for both sighted and screen reader users.

### Required fields

1. Identify all form fields on the page that take user input.
2. Fill out the form, deliberately leaving required fields blank, and submit the form.
3. For each required form field, verify at least one of the following is true:

   - The field label or group label (for example, a legend for radio buttons) indicates which fields are required.
   - Text instructions at the beginning of the form indicate which fields are required (or optional).

   If neither condition is met for a required field, it is a bug.

## Example bugs

- If separate fields are provided for a first and last name, each field must be labeled separately; a single "Name" label for both fields is not sufficient.
- A required form field is not labeled as being required.
- Placeholder text that is overwritten is used as the only visible instructions for a field, such as a date field requiring a specific format.
- Even if all fields on a page are required, they must be marked as required to prevent user errors. This can be noted at the field level or at the page level (for example, at the top of the form).

## Not a bug

- 3.3.2 Labels or Instructions applies to form fields that take data entry, but not other controls such as links, expand/collapse accordions, etc.
- A search field that uses a spyglass/magnifying glass icon as its only visible label is not a bug, because that is a commonly understood visual label for searching. Be sure there is appropriate alternative text for screen reader users to understand the purpose of the field.
- It is acceptable to display instructions only when an individual control has focus.
- It is not a bug if there is not a legend explaining the asterisk as a visual marker of a required field. The asterisk alone is sufficient, as it is a well known pattern for marking required fields.

## Techniques and bug fix recommendations

- Add visible labels to all form fields (or groups of form fields where applicable).
- Replace placeholder text with persistent visible labels.
- Add persistent visible instructions for formatting data, for example near the form field or directly in the label of the field.
- Add an asterisk (\*) to all required fields.

## Bug priority and impact levels

| **Impact level**                   | **Priority** | **Description**                                                           |
| ---------------------------------- | ------------ | ------------------------------------------------------------------------- |
| Accessibility: Task Blocking       | P1           | Not all form fields have a persistent visible label.                      |
| Accessibility: Difficult to Finish | P2           | Required form fields are not marked as required.                          |
| Accessibility: Difficult to Finish | P2           | Labels or instructions do not specify data formats for data entry fields. |

## Resources

- Success Criterion: [3.3.2 Labels or Instructions](https://www.w3.org/WAI/WCAG22/Understanding/labels-or-instructions)
- Deque University (requires login): [WCAG 2.2 Conformance Testing Methodology SC 3.3.2 Labels or Instructions](https://dequeuniversity.com/class/section-508-2017-conformance/wcag/wcag-2.0/3.3.2/)

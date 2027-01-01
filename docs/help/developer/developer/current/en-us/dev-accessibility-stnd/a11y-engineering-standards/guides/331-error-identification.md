---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eadd3526957d54f2d69951d5b0bdc35f77604a38fe72245574b94838bf38a12c
title: 3.3.1 Error Identification (A)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/dev-accessibility-stnd/a11y-engineering-standards/guides/331-error-identification.md
canonical_url: https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/331-error-identification.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f69ffb3c2a426571d00b3156fc9b6563504632bd31b3049b63f099adc3be6733
---
# 3.3.1 Error Identification (A)

This guide covers the requirements, testing protocol, and bug priority for Success Criterion (SC) 3.3.1 Error Identification, which requires that when an input error is automatically detected, the item in error is identified and the error is described to the user in text.

## Benefits

Success Criterion (SC) 3.3.1 Error Identification benefits all users, as identifying form errors is good for usability in general. For accessibility purposes in particular, primary user groups that benefit include those with cognitive disabilities who may have more difficulty figuring out a field is in error, those with motor disabilities who benefit from fewer keystrokes to correct errors, and individuals with visual disabilities who cannot quickly visually scan a page for clues to fix an error.

**note:** This SC differs from [3.3.3 Error Suggestion (AA)](https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/333-error-suggestion.md) because this one (3.3.1) is about identifying fields in error, and 3.3.3 goes further in requiring descriptive suggestions for fixing the errors.

## Requirements

**note:** Although WCAG guidelines are applicable to mobile devices and desktop, these requirements and testing steps are mainly aimed at desktop environments.

### WCAG requirements

If an input error is automatically detected, the item that is in error is identified and the error is described to the user in text.

**note:** This SC does not offer specific guidelines for what is written in the errors; for that guidance, see [3.3.3 Error Suggestion (AA)](https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/333-error-suggestion.md).

### Salesforce Accessibility Standards

Inline error messages must be programmatically associated with their form field, so that screen readers read the error message when the user tabs to the field in error. Use `aria-describedby` to associate errors with their field. See the [SLDS Form Element blueprint](https://www.lightningdesignsystem.com/2e1ef8501/p/96252b-form-element/b/450cfc).

Additionally, follow the Error Handling guidance in the [SLDS Global Focus](https://www.lightningdesignsystem.com/2e1ef8501/p/92a50f-global-focus/t/1437556031) guidelines:

"If a form submission fails, move focus to the error message or the first invalid field. This immediately directs users to what needs attention."

**note:** Salesforce Accessibility Standards are specific requirements that go beyond the WCAG guidelines, but are required at Salesforce, and bugs get filed against them if not met.

## Best practices

- Error messages should be visually placed in-line (or directly adjacent to) the field in error.

**note:** Best practices are **strongly recommended** for new designs, features, or user stories, but bugs aren't filed against them.

## Testing protocol

1. If a form is available on the page, submit it making sure each answer is incorrect. For example, leave fields blank, enter out-of-range values, or use incorrect formatting.
2. Check for errors that appear both onBlur (by tabbing through the fields) and on submitting the form.
3. When an input error is detected automatically, confirm that errors are identified in text. If an error is not identified in text, it is a bug.

## Example bugs

- Form fields in error are not identified. For example, a user clicks **Submit**, and the form reloads without submitting, with no text indicator of why the page has reloaded without submitting the form.
- The error is shown with an icon or a color change, but not in text. (Note that if color change alone is used to show a field in error, it is also a bug under [1.4.1 Use of Color](https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/141-use-of-color.md).)

## Not a bug

- 3.3.1 Error Identification does not prescribe whether error messages are detected onBlur or on submit. Either method can work, as long as the detected errors are presented to the user in text.
- **Although it is a best practice and strongly recommended to present error messages in-line with the field in error**, this SC does not prescribe placement of text error messages. They could be in-line or at the top of the page, as long as they are identified in text and programmatically associated with the field in error.

## Techniques and bug fix recommendations

- Make sure all form errors detected are identified in text.

## Bug priority and impact levels

| **Impact level**             | **Priority** | **Description**                                  |
| ---------------------------- | ------------ | ------------------------------------------------ |
| Accessibility: Task Blocking | P1           | Form fields in error are not identified in text. |

## Resources

- Success Criterion: [3.3.1 Error Identification](https://www.w3.org/WAI/WCAG22/Understanding/error-identification.html)
- Deque University (requires login): WCAG 2.2 Conformance Testing Methodology [SC 3.3.1 Error Identification](https://dequeuniversity.com/class/wcag-conformance/interpreting/wcag/a/3.3.1/)

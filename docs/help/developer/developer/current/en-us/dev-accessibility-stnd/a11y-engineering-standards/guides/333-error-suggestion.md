---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d4be05ddfe50897ba33027b0cec3cab37f58f9e19e164745ac5eb99eaae758b2
title: 3.3.3 Error Suggestion (AA)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/dev-accessibility-stnd/a11y-engineering-standards/guides/333-error-suggestion.md
canonical_url: https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/333-error-suggestion.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 31324f1779b89edb557d808c8fb299533de99096d254a051bdb76ddddfcd847d
---
# 3.3.3 Error Suggestion (AA)

This guide covers the requirements, testing protocol, and bug priority for Success Criterion (SC) 3.3.3 Error Suggestion, which requires that when an input error is automatically detected and suggestions for correction are known, the suggestions are provided to the user.

## Benefits

Success Criterion (SC) 3.3.3 Error Suggestion benefits all users, because providing suggestions for correcting errors is good for usability in general. For accessibility purposes in particular, primary user groups that benefit include those with cognitive disabilities who may have more difficulty figuring out the cause of an error, those with motor disabilities who benefit from fewer keystrokes to correct errors, and individuals with visual disabilities who cannot quickly visually scan a page for clues to fix an error.

**note:** This SC differs from [3.3.1 Error Identification (A)](https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/331-error-identification.md) in that it is about providing appropriate suggestions to correct fields in error, rather than only identifying the fields in error. This SC goes further and deals with the content of the error messages.

## Requirements

**note:** Although WCAG guidelines are applicable to mobile devices and desktop, these requirements and testing steps are mainly aimed at desktop environments.

### WCAG requirements

If an input error is automatically detected and suggestions for correction are known, then the suggestions are provided to the user, unless it would jeopardize the security or purpose of the content (for example, if the user gets an exam question wrong and providing the correct answer could lead to cheating).

### Salesforce Accessibility Standards

No additional requirements.

**note:** Salesforce Accessibility Standards are specific requirements that go beyond the WCAG guidelines, but are required at Salesforce, and bugs get filed against them if not met.

## Testing protocol

1. If a form is available on the page, submit it making sure each answer is incorrect. For example, leave fields blank, enter out-of-range values, or use incorrect formatting.
   - Check for errors that appear both onBlur (by tabbing through the fields) and upon submitting the form.
2. When an input error is detected automatically, confirm that the associated error message offers a clear suggestion for its correction. Appropriate suggestions include:

   - Notifying the user that a mandatory field is blank.
   - Describing the specific format required for the field in error.
   - Defining the permissible range of values for the field in error.

   If an error message does not provide a suggestion for correction, it is a bug.

## Example bugs

It is a bug if only a generic error message is provided without ways to correct the error. Examples include:

| **Inaccessible error message**            | **Why it's a bug**                                                                                                                         |
| ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| An error was detected on the page.        | It doesn't say which fields were in error or what to do to fix the error.                                                                  |
| This field contains invalid input.        | The message doesn't say why the input is invalid, for example, is it a number outside a given range? Is it text entered in a number field? |
| Exception Error: Null pointer at index 0. | Most users don't know what "index 0" is or how to fix it.                                                                                  |

## Not a bug

If providing errors would compromise security or defeat the purpose of the content, it is not a bug under Error Suggestion. Examples include:

- **Security:** If a username doesn't exist in the system, but telling the user that username does not exist would jeopardize the security of the system, it is not a bug to provide a more generic error message such as "Incorrect credentials."
- **Exams:** If the user is taking an exam and gets an answer wrong, and providing the right answer would enable cheating, it is not a bug.
- **Search results:** If the user enters a random string of characters (for example, "hdg438979i") into a search field and no results are found, "No results found." is a sufficient message, because a correction to a search field is not necessarily known to the system.

## Techniques and bug fix recommendations

Make sure error messages are descriptive enough that the user can understand how to fix them. Examples include:

| **Inaccessible error message**            | **Accessible example**                                       |
| ----------------------------------------- | ------------------------------------------------------------ |
| An error was detected on the page.        | The "Email address" field does not contain an email address. |
| This field contains invalid input.        | Enter a number between 1 and 100.                         |
| Exception Error: Null pointer at index 0. | The "Last Name" field cannot be left blank.                  |
| The date is out of range.                 | The End Date must occur sometime in the future.              |

## Bug priority and impact levels

| **Impact level**                   | **Priority** | **Description**                                                                                                                                                                                                                                                        |
| ---------------------------------- | ------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Accessibility: Difficult to Finish | P2           | When an error is detected and the user is notified, a suggestion is not provided to help them resolve it. Generic error messages are not descriptive enough to guide users in resolving the issue. Users are left to fix the issue through "trial and error guessing". |

## Resources

- Success Criterion: [3.3.3 Error Suggestion](https://www.w3.org/WAI/WCAG22/Understanding/error-suggestion.html)
- Deque University (requires login): [WCAG 2.2 Conformance Testing Methodology SC 3.3.3 Error Suggestion](https://dequeuniversity.com/class/wcag-conformance/interpreting/wcag/aa/3.3.3/)

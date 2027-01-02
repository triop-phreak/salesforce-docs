---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 91c5c79b26cf13894e683d5c08f5a350611f44c38f149a0b519801716f670b08
title: 3.3.4 Error Prevention (Legal, Financial, Data) (AA)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/dev-accessibility-stnd/a11y-engineering-standards/guides/334-error-prevention-legal-financial-data.md
canonical_url: https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/334-error-prevention-legal-financial-data.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a1cf1d68eb64c92a23791fb04daa1f882e406e65160c23bc189495def564a1f0
---
# 3.3.4 Error Prevention (Legal, Financial, Data) (AA)

Success Criterion (SC) 3.3.4 Error Prevention requires that high-stakes submissions, such as legal commitments, financial transactions, and the modification or deletion of user data, be reversible, checked, or confirmed before they take effect. This guide covers the requirements, how to test them, example bugs, and fixes.

## Benefits

Success Criterion (SC) 3.3.4 Error Prevention benefits all users, because preventing errors in high-stakes submissions is good for usability in general. For accessibility purposes in particular, primary user groups that benefit include those with cognitive disabilities who may make more errors when entering data, those with motor disabilities who may accidentally trigger submission or deletion actions, and individuals with visual disabilities who may not be able to quickly spot and correct a mistake before it is committed.

**note:** This SC differs from [3.3.1 Error Identification (A)](https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/331-error-identification.md) and [3.3.3 Error Suggestion (AA)](https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/333-error-suggestion.md), which deal with surfacing and describing input errors. 3.3.4 goes further, requiring that high-stakes submissions be reversible, checked, or confirmed before they take effect.

## Requirements

**note:** Although WCAG guidelines are applicable to mobile devices and desktop, these requirements and testing steps are mainly aimed at desktop environments.

### WCAG requirements

For pages that cause legal commitments, financial transactions, user-controlled data to be modified or deleted, or test responses to be submitted, at least one of the following must be true:

- **Reversible:** The submission can be reversed (for example, via an undo action or a recycle bin).
- **Checked:** Data entered by the user is checked by the system for input errors and the user is given an opportunity to correct them before submitting.
- **Confirmed:** A mechanism is available for users to review, confirm, and correct information before finalizing the submission.

Examples of items in scope for 3.3.4:

- **Contract signing:** Clicking "Accept" on a legal agreement or signing a Contract record.
- **Quote acceptance:** Finalizing a quote that triggers an order or moves an opportunity to "Closed Won" (often involving pricing and terms).
- **Billing and payments:** Submitting payment or finalizing an invoice.
- **Records:** Deleting, merging duplicate records, or changing ownership of a record.

Examples of items out of scope for 3.3.4:

- Editing a single text field (for example, updating a "Description" or "Notes" field).
- Changing a personal preference (for example, choosing "Dark Mode" or collapsing a sidebar).
- Internal logs or metadata that the user doesn't directly own.

### Salesforce Accessibility Standards

No additional requirements.

**note:** Salesforce Accessibility Standards are specific requirements that go beyond the WCAG guidelines, but are required at Salesforce, and bugs get filed against them if not met.

## Testing protocol

1. Identify any forms or actions on the page that fall within scope: legal commitments, financial transactions, deletion or modification of user data, or test/exam submissions.
2. For each in-scope action, confirm that at least one of the following is true:

   - The action can be reversed or undone after completion.
   - The form checks for errors before submission and gives the user an opportunity to correct them.
   - The user is presented with a review or confirmation step before the action is finalized.

   If none of these conditions is met, it is a bug.

## Example bugs

- A row in a table has a **Delete** action, but there is no confirmation for the user to double-check before the row is deleted, and there is no way to retrieve the row once it's deleted.

## Not a bug

- If an action is reversible, a confirmation dialog before deleting is not required. For example, for delete actions, a confirmation message is not required if the item being deleted goes to a recycle bin where it can be restored.
- In a multi-step process, if each step validates and the user can go to previous steps and check before proceeding, 3.3.4 is satisfied even without a final review step.

## Techniques and bug fix recommendations

- Where reversal is not possible, add a confirmation step before finalizing the action.
- Where a confirmation dialog is used, make sure it is accessible: focus moves to the dialog, it is marked as a dialog `role`, and the confirmation and cancel actions are clearly labeled.
- Use the [SLDS Confirmation Modal](https://www.lightningdesignsystem.com/2e1ef8501/p/312197-validation/t/9bb44952a3) pattern for destructive actions.

## Bug priority and impact levels

| **Impact level**             | **Priority** | **Description**                                                                                                                                                                          |
| ---------------------------- | ------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Accessibility: Task Blocking | P1           | A high-stakes action (legal, financial, data modification/deletion, or test submission) occurs without the required error prevention: reversibility, system check, or user confirmation. |

## Resources

- Success Criterion: [3.3.4 Error Prevention (Legal, Financial, Data)](https://www.w3.org/WAI/WCAG22/Understanding/error-prevention-legal-financial-data.html)
- Deque University (requires login): [WCAG 2.2 Conformance Testing Methodology SC 3.3.4 Error Prevention (Legal, Financial, Data)](https://dequeuniversity.com/class/wcag-conformance/interpreting/wcag/aa/3.3.4/)

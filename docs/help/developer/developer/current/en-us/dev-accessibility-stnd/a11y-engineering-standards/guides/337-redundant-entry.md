---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d0459482e15b35698a320b26d9fefa67d395d3453201866a81be5cc05ebc8b69
title: 3.3.7 Redundant Entry (A)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/dev-accessibility-stnd/a11y-engineering-standards/guides/337-redundant-entry.md
canonical_url: https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/337-redundant-entry.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9b5d84d23c1ed04889134f1c3dffa045653db4350878b5de25d4d2c87dd8a7ea
---
# 3.3.7 Redundant Entry (A)

Success Criterion (SC) 3.3.7 Redundant Entry requires that information a user already provided in a process is auto-populated or available to select when it is needed again in that same process. This guide covers the requirements, exceptions, testing steps, example bugs, and fixes.

## Benefits

Success Criterion (SC) 3.3.7 Redundant Entry helps users with cognitive disabilities, such as memory or attention impairments, who struggle to re-enter previously provided information. Avoiding data repetition reduces cognitive load and minimizes errors in multi-step processes.

This criterion also aids users with motor disabilities who use alternative input devices, because re-entering data is physically demanding. Features like auto-population or selectable data decrease the effort required for form interactions.

## Requirements

**note:** Although WCAG guidelines are applicable to mobile devices and desktop, these requirements and testing steps are mainly aimed at desktop environments.

### WCAG requirements

Information previously entered by or provided to the user that is required again in the same process must either be auto-populated or available for the user to select.

- "Same process" refers to a sequence of steps treated as a single task, such as a multi-step form, a wizard, a checkout flow, or a multi-screen Flow. It does not apply across separate, unrelated tasks or sessions.
- "Auto-populated" means the system fills in the field on behalf of the user without requiring any action.
- "Available for the user to select" means the previously entered value is offered as an option (for example, in a dropdown, a pre-checked checkbox, or a pre-filled field the user can confirm or change).
- The user must not be required to memorize or manually re-type information they have already provided in an earlier step of the same process.

**Exceptions:** Re-entering information is not required when:

- Re-entering the information is essential to the purpose of that step (for example, a "Confirm password" field, where the intent is to verify accuracy through re-entry).
- The previously entered information is no longer valid at the point of re-entry (for example, a shipping address entered at the start of a flow that has since been updated by the user).
- The information was provided in a security context and is inappropriate to retain or display (for example, a current password field in an account verification step).

**Notes:**

- This SC does not require that information persist across separate sessions. It applies within a single continuous process.
- This SC does not prohibit asking the user to review or confirm previously entered information. It prohibits requiring them to re-type it from memory.
- A field that is pre-filled with the previously entered value and editable by the user satisfies this SC. The user is not forced to re-enter the value. They have the option to change it if needed.

### Salesforce Accessibility Standards

No additional requirements.

**note:** Salesforce Accessibility Standards are specific requirements that go beyond the WCAG guidelines, but are required at Salesforce, and bugs get filed against them if not met.

## Testing protocol

**note:** This SC requires testing the full flow or process, not individual pages or steps in isolation.

1. Identify multi-step processes in the application, for example: multi-screen Lightning Flows, OmniScript wizards, multi-page Experience Cloud forms, checkout or application flows, and record creation wizards.
2. Begin the process and complete any step that collects user information (name, address, contact details, preferences, account information, and so on).
3. Advance to the next steps. On each subsequent step, check whether any field asks for information that was already entered in an earlier step.
4. If the same information is required again, verify that it is either auto-populated with the previously entered value, or presented as a selectable option. If the field is blank and the user must re-type the value from memory, it is a bug.
5. Confirm that the exception conditions do not apply (the re-entry is not a deliberate verification step, the information has not changed, and it was not entered in a security context).

## Example bugs

- A multi-step account registration flow collects the user's full name and email address on step 1. Step 3 presents a profile setup form that includes blank Name and Email fields, requiring the user to enter the same information again with no pre-population.
- A loan application asks for the applicant's date of birth on the Personal Information step and again on the Identity Verification step, with no carry-forward of the previously entered value.
- A checkout flow on an Experience Cloud site asks for billing address information on one page and shipping address information on the next, with no pre-population and no "same as billing" option, even when the two addresses are identical for most users.
- A multi-step setup wizard collects organization name on screen 1. Screen 6 of the same wizard presents a blank "Account Name" field that maps to the same data, with no prefill from the earlier step.

## Not a bug

- A "Confirm password" or "Re-enter email" field that intentionally requires the user to type a value twice for verification purposes. Re-entry that is essential to the purpose of the step is explicitly excluded from this SC.
- A field that was pre-populated but was subsequently cleared by the user. The SC requires that the system offer the value; it does not require that the user accept it.
- Asking the user to re-enter information in a new, unrelated task or process. The SC applies only within a single continuous process, not across separate tasks or sessions.
- A field that carries forward a previously entered value but allows the user to edit it. Editable pre-population satisfies the SC.
- A security re-authentication step that requires the user to re-enter a password. Information provided in a security context is explicitly excluded.

## Techniques and bug fix recommendations

- For confirmation and review screens, render previously entered values as pre-filled editable inputs or as visible read-only text rather than blank fields. If read-only text is used, make sure it is not conveyed only through visual styling; mark it as non-interactive programmatically so AT users understand they are not expected to enter a value.
- In OmniScript and Lightning Flow, use merge fields and formula fields to carry previously entered values forward into later steps rather than presenting blank fields that repeat earlier questions.
- When a multi-step form collects a billing address and then a shipping address, pre-populate the shipping address with the billing address values and provide a clearly labeled checkbox such as "Same as billing address." This satisfies the SC and reduces effort for users who have the same address for both.
- For record creation wizards that span multiple screens, store user-entered values in the component's state or in a parent controller and pass them forward, rather than relying on the user to remember and re-enter them.
- For flows that can be saved and resumed, consider whether information entered in a previous session is still valid and, if so, pre-populate it on resume.

## Bug priority and impact levels

| **Impact level**                   | **Priority** | **Description**                                                                                                                                                   |
| ---------------------------------- | ------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Accessibility: Difficult to Finish | P2           | A multi-step process requires users to re-enter information they have already provided in an earlier step, with no auto-population or selectable option provided. |

## Resources

- Success Criterion: [3.3.7 Redundant Entry](https://www.w3.org/WAI/WCAG22/Understanding/redundant-entry)
- Deque University (requires login): [SC 3.3.7 Redundant Entry](https://dequeuniversity.com/class/wcag-2.2-conformance/wcag/a/wcag22a/3.3.7/)

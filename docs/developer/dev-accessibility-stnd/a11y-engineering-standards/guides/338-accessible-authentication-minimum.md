---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d88063a4926028facd769a71f094c2055966d8d4915a59dc8e6fb963f112d752
title: 3.3.8 Accessible Authentication (Minimum) (AA)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/dev-accessibility-stnd/a11y-engineering-standards/guides/338-accessible-authentication-minimum.md
canonical_url: https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/338-accessible-authentication-minimum.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 66b20d0112baae1159f6557a2a2fecb2e2a6639a449a0ddf9e2a5dddb9401b87
---
# 3.3.8 Accessible Authentication (Minimum) (AA)

Success Criterion (SC) 3.3.8 Accessible Authentication (Minimum) requires that authentication does not depend on a cognitive function test, such as a CAPTCHA that asks users to transcribe characters, unless an exception applies. This guide covers the requirements, best practices, testing steps, example bugs, and fixes.

## Benefits

Success Criterion (SC) 3.3.8 Accessible Authentication (Minimum) has to do with CAPTCHAs, puzzles, and similar methods of authentication. This SC primarily benefits users with cognitive disabilities, including those with memory impairments, dyslexia, dyscalculia, and attention disorders, who find it difficult or impossible to complete cognitive function tests as a condition of authentication. Requiring a user to solve a puzzle, recognize and retype distorted characters, recall a sequence of symbols, or mentally transcribe content imposes barriers that have nothing to do with whether the user is authorized to access the system.

Users with motor disabilities also benefit. Cognitive tests that require precise clicking, drag-and-drop interaction, or timed responses add to the authentication burden for users who rely on switch access, keyboard-only navigation, or voice control.

## Requirements

**note:** Although WCAG guidelines are applicable to mobile devices and desktop, these requirements and testing steps are mainly aimed at desktop environments.

### WCAG requirements

A cognitive function test must not be required to complete any step in an authentication process unless at least one of the following is true:

- An alternative authentication method is available that does not require a cognitive function test.
- A mechanism is provided to assist the user in completing the cognitive function test.
- The cognitive function test involves recognizing objects (not characters, symbols, or other non-object content).
- The cognitive function test involves identifying non-text content that the user provided to the site (for example, selecting an image the user uploaded as part of their account setup).

A cognitive function test is defined as a task that requires the user to remember, manipulate, or transcribe information, including, but not limited to: solving a math problem, typing a sequence of characters from a CAPTCHA, solving a puzzle, or correctly ordering items.

**Notes:**

- Allowing the user to paste a password into the password field, or allowing a browser or third-party password manager to autofill credentials, satisfies the "mechanism to assist" condition for typical username/password flows.
- Blocking paste functionality in password fields or username fields is a failure of this SC.
- Multi-factor authentication (MFA) steps such as entering a code from an SMS text or an authenticator app do satisfy this SC, provided the user's device (or a password manager) can autofill the code, or a copy-and-paste path is available.
- Standard username/password authentication satisfies this SC when paste and autofill are permitted.
- Image-based CAPTCHA (where the user must type distorted characters) is a failure. Object recognition CAPTCHA (where the user clicks on images of a named object, such as "click all images with traffic lights") is an exception and satisfies this SC.

### Salesforce Accessibility Standards

No additional requirements.

**note:** Salesforce Accessibility Standards are specific requirements that go beyond the WCAG guidelines, but are required at Salesforce, and bugs get filed against them if not met.

## Best practices

- For one-time-code fields in MFA flows, use `autocomplete="one-time-code"` so that mobile devices and password managers can offer to autofill SMS or authenticator codes.
- When designing re-authentication flows (for example, session expiry prompts), allow the user to paste their password and permit password manager autofill. Do not strip paste from re-auth fields that were not a concern in the original login form.
- When implementing CAPTCHA on Experience Cloud or other Salesforce-hosted pages, prefer an audio alternative or object-recognition approach over character-transcription. Provide a clearly labeled mechanism to switch between CAPTCHA types.

**note:** Best practices are **strongly recommended** for new designs, features, or user stories, but bugs aren't filed against them.

## Testing protocol

1. Navigate to each authentication page: login forms, re-authentication prompts, MFA entry screens, password reset flows, and any identity verification steps.
2. On each page, attempt to paste a value into every credential field (username, email, password, one-time code). If paste is blocked (that is, the field does not accept pasted input), it is a bug.
3. Check whether a browser password manager or autofill offers to populate credential fields. If the form prevents autofill (via `autocomplete="off"` or JavaScript that clears autofilled values), it is a bug.
4. If a CAPTCHA or similar challenge is present, determine whether it is a cognitive function test (character transcription, puzzle, math problem, symbol sequence). If so, check for an alternative non-cognitive path or an object-recognition-only variant. If a cognitive function test is present with no alternative non-cognitive path, it is a bug.
5. On one-time code (MFA) entry screens, copy a full code and attempt to paste it into the first input field. Verify that the entire code is accepted and successfully populates the form. If it drops characters or requires manual typing, it is a bug.
6. If no alternative to a cognitive function test exists, and no mechanism assists completion, it is a bug.

## Example bugs

- A login form's password field blocks the paste action. Attempting to paste a password results in no input, forcing the user to type the password manually.
- A re-authentication modal that appears after session expiry clears the password field after autofill and prevents the user from submitting a credential supplied by a password manager.
- An Experience Cloud login page uses a character-transcription CAPTCHA with no audio alternative and no alternative authentication method available to the user.
- An MFA step uses `autocomplete="off"` on the one-time code field, preventing mobile devices from offering to auto-fill the code delivered by SMS.
- A custom login component implements a JavaScript paste handler that strips pasted content from the username field before it reaches the input value.
- A password reset flow requires the user to answer a security question by recalling and typing a previously memorized answer. No alternative method (such as paste or being able to use a password manager) is offered.
- Many modern login screens use individual, separated boxes for each digit of a multi-factor authentication (MFA) code. If a user attempts to paste a copied code into the first box, and it blocks the paste or only populates the first digit (forcing them to manually type the rest), this is a bug.

## Not a bug

- A login form requires a username and password, allows paste and autofill on both fields, and has no CAPTCHA. This is a fully conformant standard credential flow.
- A CAPTCHA that asks the user to click on all images containing a named object (for example, traffic lights or bicycles) satisfies the object recognition exception.
- An identity verification step that asks the user to select a photo they previously uploaded to their account satisfies the user-provided content exception.

## Techniques and bug fix recommendations

- To allow paste on credential fields, do not attach JavaScript paste event listeners that call `event.preventDefault()`.
- To enable autofill, make sure `autocomplete="username"` or `autocomplete="email"` is on the identifier field, and `autocomplete="current-password"` is on the password field. For LWC `lightning-input` components, pass the `autocomplete` attribute directly. Verify in the rendered DOM that the attribute appears on the native `<input>` element. Also see [1.3.5 Input Purpose](https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/135-identify-input-purpose.md).
- For MFA one-time code fields: add `autocomplete="one-time-code"` to allow mobile OS autofill from SMS. Verify in the rendered DOM.
- For CAPTCHA: replace character-transcription CAPTCHAs with an object-recognition alternative, or implement a non-CAPTCHA authentication path (passkeys, email magic link, SSO) alongside any CAPTCHA option so users have an accessible alternative.
- For Experience Cloud sites using the standard Login component, verify the component's rendered output to confirm `autocomplete` attributes are present on credential fields. The standard component should set these, but custom-styled wrappers or overrides can strip them.

## Bug priority and impact levels

| **Impact level**                   | **Priority** | **Description**                                                                                                                                                                                      |
| ---------------------------------- | ------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Accessibility: Difficult to Finish | P2           | An authentication step blocks paste or autofill on a credential field, or requires completion of a cognitive function test (character CAPTCHA, puzzle, math problem) with no accessible alternative. |
| Accessibility: Limited Impact      | P3           | An MFA or one-time-code field is missing `autocomplete="one-time-code"`, preventing automated code-fill on mobile but not blocking authentication entirely.                                          |

## Resources

- Success Criterion: [3.3.8 Accessible Authentication (Minimum)](https://www.w3.org/WAI/WCAG22/Understanding/accessible-authentication-minimum.html)
- Deque University (requires login): [SC 3.3.8 Accessible Authentication (Minimum)](https://dequeuniversity.com/class/wcag-2.2-conformance/wcag/aa/wcag22aa/3.3.8/)

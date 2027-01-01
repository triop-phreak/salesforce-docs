---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5b06779a6dec8a6d1ddd90e9488b487fe091bbac80ad30304ed04cdad92d7adb
title: 1.3.5 Identify Input Purpose (AA)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/dev-accessibility-stnd/a11y-engineering-standards/guides/135-identify-input-purpose.md
canonical_url: https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/135-identify-input-purpose.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dabbf2db9ac1008ba3db631501bf8dadbc43cedc20f0572b681bf9daf791857b
---
# 1.3.5 Identify Input Purpose (AA)

Success Criterion (SC) 1.3.5 Identify Input Purpose requires that the purpose of each form field that collects personal information about the user is programmatically determinable, by using the HTML `autocomplete` attribute with a valid token. This page describes the benefits, requirements, testing steps, example bugs, and fix recommendations.

## Benefits

SC 1.3.5 Identify Input Purpose primarily benefits users with dyslexia, memory impairments, cerebral palsy, motor neuron disease, stroke, cognitive disabilities that affect decision-making, and mobility impairments that make manual text entry difficult or painful. When the purpose of a form field collecting personal information (that is, data specifically about that user) is programmatically identified, browsers and assistive technologies can:

- Autofill fields with user-specific information, reducing the need to type personal data
- Display icons or symbols representing what kind of data is expected, which helps users who benefit from visual cues beyond text labels
- Support password managers and other assistive tools that rely on known input purpose tokens

## Requirements

**note:** Although WCAG guidelines apply to mobile devices and desktop, these requirements and testing steps are mainly aimed at desktop environments.

### WCAG requirements

**note:** These requirements apply only to fields that specifically collect personal information about the user and are covered by the [WCAG input purposes list](https://www.w3.org/TR/WCAG22/#input-purposes). If the user is entering information about another user, they don't apply.

The purpose of each input field that collects personal information about the user must be programmatically determinable. This requirement applies to fields that meet all of these conditions:

- Input fields accepting text or numbers (`<input>`, `<select>`, `<textarea>`)
- Fields that collect personal information as defined in the [WCAG input purposes list](https://www.w3.org/TR/WCAG22/#input-purposes)
- Fields in forms where the user is providing their own personal data

The mechanism is the HTML `autocomplete` attribute with a specific, valid token from the WCAG input purposes list. The attribute must:

- Be present on the `input` element
- Use a valid, specific token from the [WCAG input purposes list](https://www.w3.org/TR/WCAG22/#input-purposes), for example, `given-name`, `family-name`, `email`, `new-password`, `current-password`, `tel`, `street-address`, `postal-code`, or `country-name`
- Match the actual purpose of the field

Using `autocomplete="on"` or `autocomplete="off"` alone doesn't satisfy this SC, because neither value identifies the specific purpose of the field.

### Salesforce Accessibility Standards

No additional requirements.

**note:** Salesforce Accessibility Standards are specific requirements that go beyond the WCAG guidelines. Salesforce requires them, and bugs are filed against them if they aren't met.

## Testing protocol

**note:** When testing SC 1.3.5, make sure you're testing the rendered DOM.

Using browser DevTools:

1. Go to the page with a form that collects personal information from the user.
2. Inspect each input field. Right-click and select Inspect, or open DevTools and go to Elements.
3. Locate the `<input>`, `<select>`, or `<textarea>` element in the DOM. Check whether its purpose is on the [WCAG input purposes list](https://www.w3.org/TR/WCAG22/#input-purposes).
4. Check for the presence of an `autocomplete` attribute.
   - If the `autocomplete` attribute is necessary (based on the [WCAG input purposes list](https://www.w3.org/TR/WCAG22/#input-purposes)) but not present, it's a bug.
   - If the attribute is present, continue to step 5.
5. Verify that the value is a valid, specific token from the [WCAG input purposes list](https://www.w3.org/TR/WCAG22/#input-purposes). The following are bugs:
   - No `autocomplete` attribute present
   - `autocomplete="off"` or `autocomplete="on"` with no specific token
   - A fabricated or invalid string, for example, `autocomplete="no-autofill-please"`
6. Verify that the value matches the actual purpose of the field. A field labeled "First name" should use `autocomplete="given-name"`, not `autocomplete="name"`.
7. For address forms, verify that `address-level2` and `address-level3` aren't used alongside `street-address` on the same form.

## Example bugs

- Non-standard or fabricated values such as `autocomplete="no-autofill-please"`. These values are invalid tokens and don't satisfy WCAG.
- A registration form contains fields for First Name, Last Name, and Email. None of the fields have an `autocomplete` attribute applied.
- An Account sign-up form uses `autocomplete="on"` on the Email field, rather than `autocomplete="email"`.
- An application submission flow collects address information (street, city, postal code, state, phone) but doesn't include `autocomplete` attributes on any of the fields.

## Not a bug

- Form fields that don't collect personal information about the user aren't required to have `autocomplete` attributes under this SC. This exception includes search boxes, filter inputs, configuration fields, and any fields where the data being entered isn't the user's own personal information (for example, entering a customer's name into a support ticket or filtering records by a record name).
- Form field purposes outside of the [WCAG input purposes list](https://www.w3.org/TR/WCAG22/#input-purposes) aren't covered by this SC.
- The `autocomplete` attribute isn't required for general-purpose `textarea` elements (for example, case descriptions or notes), unless the specific `textarea` directly collects personal information about the user.
- Fields in multi-factor authentication (MFA) or one-time-code flows that use `autocomplete="one-time-code"` are conformant, because this is a valid specific token for that purpose.

## Techniques and bug fix recommendations

- Add the appropriate `autocomplete` attribute with a valid token to the `input` element.
- For custom LWC components, verify that the attribute is rendered onto the native input in the DOM, not only set on the outer component wrapper.

## Bug priority and impact levels

| **Impact level** | **Priority** | **Description** |
| ---------------- | ------------ | --------------- |
| Accessibility: Difficult to Finish | P2 | The `autocomplete` attribute is incorrect or missing on a field collecting personal information about the user that falls under the [WCAG input purposes list](https://www.w3.org/TR/WCAG22/#input-purposes). |

## Resources

- Success Criterion: [SC 1.3.5 Identify Input Purpose](https://www.w3.org/WAI/WCAG22/Understanding/identify-input-purpose.html)

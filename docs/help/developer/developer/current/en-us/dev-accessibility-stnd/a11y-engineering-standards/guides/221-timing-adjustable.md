---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aa1ac5c18adcc5ec58ea4fdc75f373cd30f056b18d7d60876db4cb29af8b6e37
title: 2.2.1 Timing Adjustable (A)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/dev-accessibility-stnd/a11y-engineering-standards/guides/221-timing-adjustable.md
canonical_url: https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/221-timing-adjustable.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 328817aef8fb8d1202695a700a9246817c8bff6dc3841991fabf81b23db6e8a8
---
# 2.2.1 Timing Adjustable (A)

Success Criterion (SC) 2.2.1 Timing Adjustable requires that users can turn off, adjust, or extend time limits, such as session timeouts, so they don't get interrupted in the middle of a task. This guide also covers the Salesforce standard for toast messages that disappear on their own.

## Benefits

Success Criterion (SC) 2.2.1 Timing Adjustable helps users who may encounter difficulties interacting with a system when the system imposes time limits or times out automatically. These users may include individuals with cognitive disabilities or reading disabilities, users with motor impairments, or people with visual impairments using a screen reader who may need more time to understand a page's layout. Allowing users to adjust or extend time limits or session timeouts ensures users don't get interrupted in the middle of a task, possibly losing their work.

## Requirements

**note:** Although WCAG guidelines apply to mobile devices and desktop, these requirements and testing steps are mainly aimed at desktop environments.

### WCAG requirements

Any time limit (for example, a session timeout) set by the content must allow for at least one of the following:

- **Turn it off:** Disable the time limit before it kicks in.
- **Adjust it:** Set the time limit to at least 10 times the default before it kicks in.
- **Extend it:** Users get a warning before it expires with at least 20 seconds to extend it (extendable at least 10 times).

#### Exceptions

No requirement applies if the time limit is one of the following:

- Required for a real-time event (for example, a live auction)
- Essential to the activity (extending would invalidate it, for example, a timed exam, or a time limit for a one-time passcode [OTP] in multi-factor authentication)
- Longer than 20 hours

**note:** While 2.2.1 Timing Adjustable focuses on the time the user has to act, make sure that toasts also meet [4.1.3 Status Messages](https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/413-status-messages.md) by being announced to screen reader users.

### Salesforce Accessibility Standards

Toast messages or any other messages (such as errors) that pop up for a time and disappear on their own are bugs under 2.2.1 if:

- There is actionable content (such as a link or button) in the toast that the user cannot access once the toast disappears.
- The toast contains information (for example, an error or warning) that is not shown anywhere else.
- The toast is the only way to know whether an action succeeded or failed.

If any of these scenarios are true, the toast messages must be sticky so they persist until dismissed by the user. See [SLDS Toast Dismissal](https://www.lightningdesignsystem.com/2e1ef8501/p/216f79-toast).

Toast messages that are exempt from this SC and should not be filed as bugs include:

- Success messages that have information the user can discover elsewhere. For example, if a toast reads "Saved successfully!" but the user can also find the saved item, it's fine if the toast automatically disappears.
- Any messages that are not critical and do not need a response.

**note:** Salesforce Accessibility Standards are specific requirements that go beyond the WCAG guidelines. Salesforce requires them, and bugs are filed against them if they aren't met.

## Best practices

While 20 seconds is the minimum for allowing users to extend a timeout situation, we recommend 60 seconds or more, especially for modal warnings.

**note:** Best practices are **strongly recommended** for new designs, features, or user stories, but bugs aren't filed against them.

## Testing protocol

1. Identify any of the following on pages tested:
   - Automatic session timeouts or logouts
   - Time limits on forms, quizzes, or activities
   - Temporary pop-ups or toast messages that disappear automatically
2. If a time limit exists, **at least one** of the following must be true:
   - The user can disable the timer before it starts.
   - The user can customize the timer to at least 10 times the default length.
   - A warning appears before time expires.
     - The user must have at least 20 seconds to react and extend the time limit.
     - The user must be able to extend the timer at least 10 times.
   - If the timer is on a toast message that automatically disappears, the information available in the toast must be discoverable elsewhere in the system.
     - For example, if the user created a new record and got a success toast that disappeared, the user can still go find the record to confirm it was created.
3. If none of the above is true, it's a bug.

**note:** Any controls to extend the timer must also be fully accessible, including via keyboard, color contrast, and so on. It's a common mistake to introduce timeout controls that aren't fully accessible and introduce other bugs in that way.

## Example bugs

- A user is logged out after a period of inactivity without being warned this is happening, and without being able to extend the time limit.
- An error toast message containing a link to essential help documentation disappears on its own rather than being dismissed by the user. A link to the documentation can't be found anywhere else.
- Form validation errors appear briefly, but disappear automatically after a set time.

## Not a bug

- If a toast contains information that is quickly found elsewhere, it isn't a bug if it disappears on its own. For example, if a success message says "Record created successfully!" and disappears, but the user can find the newly created record on the page below, this isn't a bug.
- A session timeout that is security-essential, such as one protecting a one-time passcode or a privileged authentication flow, may qualify for the essential exception to this SC. Recommend verifying with the feature team responsible for that authentication flow before filing a bug.

## Techniques and bug fix recommendations

- For system timeouts, warn the user (for example, with a modal dialog) and give them at least 20 seconds to respond before timing them out.
- Make sure validation errors are persistent until the error has been fixed.
- The mechanism to extend time must be reachable via keyboard and requires a simple action (for example, a single key press or button click) rather than a complex sequence.

## Bug priority and impact levels

| **Impact level**             | **Priority** | **Description**                                                                                                                  |
| ---------------------------- | ------------ | -------------------------------------------------------------------------------------------------------------------------------- |
| Accessibility: Task Blocking | P1           | The user is timed out of the system without being warned or given the opportunity to extend the time limit.                      |
| Accessibility: Task Blocking | P1           | Toasts with required information not found elsewhere, or actionable items, close before the user is able to read or take action. |

## Resources

- Success Criterion: [2.2.1 Timing Adjustable](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable)
- Deque University (requires login): [WCAG 2.2 Conformance Testing Methodology SC 2.2.1 Timing Adjustable](https://dequeuniversity.com/class/wcag-conformance/interpreting/wcag/a/2.2.1/2.2.1.a)

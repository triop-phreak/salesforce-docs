---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6d57ccaafbf08ddab3357be911fa50a265c140ed45ca5331a8a3a7509a25eafb
title: 4.1.3 Status Messages (AA)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/dev-accessibility-stnd/a11y-engineering-standards/guides/413-status-messages.md
canonical_url: https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/413-status-messages.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 363ecd96a48f0e64336e424d69c1a65b95ddc26e432e617f2e213c06cb1b839e
---
# 4.1.3 Status Messages (AA)

Success Criterion (SC) 4.1.3 Status Messages requires that important changes in content that do not take focus, such as success messages and loading indicators, are announced by screen readers without interrupting the user. This guide covers the definition of a status message, requirements, best practices, testing steps, example bugs, and fixes.

## Benefits

Success Criterion (SC) 4.1.3 Status Messages benefits users of assistive technology, particularly blind and low vision users of screen readers, by making sure they are informed about status messages that are displayed visually.

The intent of this SC is to make users aware of important changes in content that are not given focus, and to do so in a way that doesn't unnecessarily interrupt their work.

## Definition of status message

A status message is a change in content that is not a change of context. (A change of context includes the focus being moved to a message itself. If focus is moved, it does not fall under the definition of a status message.)

Status messages most typically provide information to the user on the success or results of an action, on the waiting state of an application, on system progress, or on the existence of errors.

### Examples of status messages

- Toast style success or error messages
- Error alert messages (often displayed below or next to a form field)
- Loading indicators, such as spinners
- Progress indicators
- Non-text status changes such as an icon changing shape or color
- Removal of text, such as the removal of "system busy" text

## Requirements

**note:** Although WCAG guidelines are applicable to mobile devices and desktop, these requirements and testing steps are mainly aimed at desktop environments.

### WCAG requirements

- When a status message is displayed visually, the message is announced via screen reader.
- When a status message is updated, the message is announced via screen reader. Additional screen reader-only context cues may be provided if necessary or helpful.
- When a non-textual status message is conveyed, a message indicating the status change is announced via screen reader. For example, after a user action an icon turns from a red circle to a green checkmark, indicating completion of a task. "Action completed" is announced via screen reader.
- Removal of status text: When a status message is removed from an interface, if no text replaces the removed text, a screen reader-only announcement is made indicating the new status. For example, if a status message indicates "system busy" and when the system is ready that message disappears, "system ready" is announced via screen reader (even if it is not available visually).

**Notes:**

- The purpose of this success criterion is not to force authors to generate new status messages. Its intent is to ensure that when status messages are displayed, they are programmatically identified in a way that allows assistive technologies to present them to the user.
- Information can be added to pages which does not meet the definition of a status message. For example, the list of results obtained from a search are not considered a status update and thus are not covered by this success criterion. However, brief text messages displayed about the completion or status of the search, such as "Searching...", "18 results returned" or "No results returned" would be considered status updates for the purposes of this SC if they do not take focus.

### Salesforce Accessibility Standards

- When using ARIA live regions, the container with the live region must be present in the DOM, ideally on page load, before updated content is injected into the page.

**note:** Salesforce Accessibility Standards are specific requirements that go beyond the WCAG guidelines, but are required at Salesforce, and bugs get filed against them if not met.

## Best practices

- Use `role="status"` or `aria-live="polite"` and generally avoid using `role="alert"` or `aria-live="assertive"` for the live region container.
- Provide additional context to a status message only for screen reader users if contextual cues would be helpful. For example, if a shopping cart is updated and the only change is the number of items in the cart, announce "Shopping cart: 3 items" rather than just "3".
- When using a text field with a character count that updates as the user types, we do not recommend announcing every count update, as this will clutter screen reader output. Use a pattern such as announcing the character count once the user stops typing. For an example, see the [GOV.UK Character Count](https://design-system.service.gov.uk/components/character-count/) pattern.

**note:** Best practices are **strongly recommended** for new designs, features, or user stories, but bugs aren't filed against them.

## Testing protocol

1. Identify any status messages on the page.
2. Enable a screen reader.
3. Trigger all status messages and verify the change in status or newly added information is announced by the screen reader. If a status message is not announced, it is a bug.

## Example bugs

- A toast message appears on the screen to inform the user that an action was successful. The message is not announced by a screen reader.
- An error alert message appears `onBlur` after the user tabs off of a form input, but is not announced by a screen reader.
- A progress bar is updated, but there is no indication of progress announced by a screen reader.
- A user performs a search, and results are displayed with a status message update displaying "20 results returned." However, the message is not announced by a screen reader.

## Not a bug

- It is not automatically a bug when the status message is announced via a change in context (in other words, by moving focus). That is a valid way of announcing status messages. However, this SC mainly deals with status messages that are not announced via a change in focus.
- After a user submits a form or performs an action, there is no status message displayed or announced via screen reader. This SC does not require status messages to be displayed.
- A search form lists 10 results and the individual results are not announced via screen reader. The purpose of status messages is not to communicate the entirety of page updates, but simply brief status messages about changes on the page.
- A modal or tooltip appears with new content. Focus is moved to the new content. A live region is not necessary because a screen reader user is made aware of the **change of context** provided by the change of focus.

## Techniques and bug fix recommendations

- If a visible status message is displayed but is not being announced via screen reader, make sure the container with the message has a live region `role` of either `role="status"` or `aria-live="polite"` and that the container is present on page load.
- Make sure the container remains present on DOM change. Rather than deleting the entire container and replacing it with new content, only replace the inner content of the container.
- If focus is managed and changed soon after a status update, the focus change (which is announced by screen readers) may interrupt the status message announcement. It is best to avoid programmatically managing focus when a status update is made.

## Bug priority and impact levels

| **Impact level**                   | **Priority** | **Description**                                                                                                                                                                                                                                                                          |
| ---------------------------------- | ------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Accessibility: Task Blocking       | P1           | Status messages displayed on screen are not announced by a screen reader.                                                                                                                                                                                                                |
| Accessibility: Difficult to Finish | P2           | Status messages displayed on screen are announced but screen reader users are not given enough context for the result or status change that is provided visually. (For example, the number "3" is announced, but there is no context that it is the number of items in a shopping cart.) |
| Accessibility: Limited Impact      | P3           | Loading indicator (spinner) not announced via screen reader                                                                                                                                                                                                                              |

## Resources

- Success Criterion: [4.1.3 Status Messages](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html)
- Deque University (requires login): [WCAG 2.2 Conformance Testing, Detailed Methodology SC 4.1.3 Status Messages](https://dequeuniversity.com/class/wcag-conformance/interpreting/wcag/aa/wcag21aa/4.1.3/)

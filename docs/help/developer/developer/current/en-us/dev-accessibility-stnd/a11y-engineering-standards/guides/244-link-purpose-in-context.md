---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c0dbb2f915dc56ec257b7d498642c7b2ca65e5a23c3e6a4736553de5d757e489
title: 2.4.4 Link Purpose (In Context) (A)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/dev-accessibility-stnd/a11y-engineering-standards/guides/244-link-purpose-in-context.md
canonical_url: https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/244-link-purpose-in-context.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ae4f4952dd4103b00042e1a8df8320bb48d92af00203d6ba3f0f83a7ce137894
---
# 2.4.4 Link Purpose (In Context) (A)

The purpose of each link or button must be determinable from its text alone or from programmatically associated context. This guide covers the benefits, requirements, best practices, testing protocol, and bug fix recommendations for Success Criterion (SC) 2.4.4 Link Purpose (In Context).

## Benefits

SC 2.4.4 Link Purpose (In Context) benefits many user groups, including:

- All users, who will be able to understand the purpose and function of a control by its label or the surrounding context.
- Users with motor impairments, by letting them skip links they aren't interested in, and saving them extra keystrokes from having to follow a link and then return.
- Users with cognitive disabilities who rely on clear, predictable link text to understand where a control will take them or what it will do.

## Requirements

**note:** Although WCAG guidelines are applicable to mobile devices and desktop, these requirements and testing steps are mainly aimed at desktop environments.

### WCAG requirements

The purpose of each link must be determinable from either:

- The link text alone, OR
- The link text together with its context, meaning context that is associated with the link in the DOM, such as:
  - The preceding heading (heading must be programmatically marked up, such as `<h1>` or `<h2>`)
  - The surrounding paragraph
  - List item
  - Table cell
  - Table header
  - The accessible name provided by an aria attribute

**important:** Programmatically determined context provided to assistive technology such as screen readers isn't the same as visual context. A record name that appears visually next to a link but isn't associated in the DOM (for example, via table markup, `aria-labelledby`, or containing element) doesn't satisfy this requirement. The context must be machine-readable, not just visually apparent.

**Exception:** Links whose purpose is ambiguous to all users (not just users with disabilities) are technically exempt. In practice, this exception rarely applies. If sighted users would also not know where the link leads, it may be a broader UX problem.

### Salesforce Accessibility Standards

The requirements and best practices in this document apply not only to links, but also to buttons. Button purpose must be determinable via the button text alone, or programmatically with surrounding context.

**note:** Salesforce Accessibility Standards are specific requirements that go beyond the WCAG guidelines, but are required at Salesforce, and bugs get filed against them if not met.

## Best practices

- Write button and link text that describes the destination or action, not the mechanism. "View account details" is better than "click here for account details."
- Avoid generic button or link text such as "here," "this," "link," "more," "click here," and "read more" as the sole text of a link.
- `aria-labelledby` can accept multiple space-separated IDs. You can use a concatenated `aria-labelledby` technique with multiple IDs to programmatically associate links and buttons with multiple labels, for example:
  - `<p id="item1">Item 1</p> <button id="delete1" aria-labelledby="delete1 item1">Delete</button>`
- For repeated action buttons and links (Edit, Delete, View All) in a list or table, you can also add visually hidden text using `.slds-assistive-text` so that the full accessible name includes the record name. For example: `Edit <span class="slds-assistive-text">Acme Corp</span>`.

**note:** Best practices are **strongly recommended** for new designs, features, or user stories, but bugs aren't filed against them.

## Testing protocol

First, check to see if the purpose of the link or button is clear from the text of the control alone. If the text of the control alone is enough to understand its purpose, it passes. If it isn't clear, continue to the steps below to check for programmatic context.

If the purpose of the link or button isn't clear from the text of the control alone, manually inspect elements in the DOM:

1. Right-click a link or button and choose **Inspect**.
2. In the **Elements** tab, select the **Accessibility** sub-tab.
3. Check the computed Name for the control. If the name is generic, look for `aria-labelledby` or `aria-label` attributes on the element that add record or page context. If the name is generic and no programmatic context is provided, it's a bug.
4. If the control is in a table, verify that the table uses proper semantic markup (`<th>` elements with appropriate scope, or `aria-labelledby` on the link pointing to the row header), so the row context is programmatically associated.

## Example bugs

- A help article or onboarding page contains the link text "learn more" or "click here" with no programmatic context associating it to a specific topic. Its purpose can't be determined from the link text alone.
- A related list (for example, Contacts on an Account record) contains multiple "Edit" buttons in each row, but the accessible name is just "Edit" with no association to the contact name. Screen reader users navigating the Buttons list can't determine which contact each "Edit" button acts on.
- A "View All" link appears at the bottom of a related list, but its accessible name is just "View All" with no programmatic reference to which related list it expands. In the links list, multiple "View All" links are indistinguishable.
- A row of quick-action icons at the top of a record page (Edit, Delete, Clone, Follow) are implemented as buttons containing only a `lightning-icon`. None have an `aria-label` or visually hidden text, so their accessible names are empty or meaningless.
- A Lightning component displays a truncated field value with a "Show more" button. The text is "Show more" with no programmatic association to the field name or record. Screen reader users can't determine what will be expanded.
- A Chatter post has action buttons labeled "Like," "Comment," and "Share" that are the same for every post in a feed. Without programmatic context tying each set to the associated post, screen reader users can't determine which post they're acting on.

## Not a bug

- Action buttons (Edit, Delete) in a data table where the table is built with proper semantic HTML (`<th>` elements with `scope="row"` or `scope="col"`) or uses `aria-labelledby` to associate each action button with the row header. In this case, programmatic context makes the link purpose determinable by assistive technology.
- A "View Details" link on a card component where the card heading is associated to the link via `aria-labelledby`, making the full accessible name read as "View Details: [Record Name]."
- Repeated links with identical visible text when each has a programmatically associated context through surrounding structure (like `<p>` tags or in the same list item).

## Techniques and bug fix recommendations

- Avoid using "click here," "here," "read more," "more," or "link" as the sole link text. If the visible text must remain short, supplement it with `.slds-assistive-text`.
- Add visually hidden text using `.slds-assistive-text` inside the link element: `<a href="https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/...">Edit <span class="slds-assistive-text">Acme Corp</span></a>`
  - This approach is often preferred because the visible and accessible names stay in sync, and the full name is discoverable with find-in-page and voice input.
- For icon-only links, supply an accessible name using the `aria-label` attribute on the anchor or button element, or use the alternative-text property on components that support it (for example, `lightning-button-icon`).
- For LWC data tables using `lightning-datatable`, use the `typeAttributes` property to add assistive text to action column links or use the `label` property to include the record name in the action label.
- In Flow Builder or other low-code tooling that auto-generates link labels from variable names (for example, "Var_AccountName_Link"), enter a human-readable label manually.

## Bug priority and impact levels

| **Impact level**                   | **Priority** | **Description**                                                                                                                                                                                                                                     |
| ---------------------------------- | ------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Accessibility: Difficult to Finish | P2           | The purpose or destination of a link cannot be determined solely from the link text itself or from the programmatic context immediately surrounding the link (e.g., same sentence, paragraph, list item, table cell, or table header for the cell). |

## Resources

- Success Criterion: [2.4.4 Link Purpose (In Context)](https://www.w3.org/WAI/WCAG22/Understanding/link-purpose-in-context.html)
- Deque University (requires login): [SC 2.4.4 Link Purpose (In Context)](https://dequeuniversity.com/class/wcag-conformance/interpreting/wcag/a/2.4.4/)

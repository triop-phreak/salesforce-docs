---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f120763240abddc8f789b166d20f07830e8a01cf246d020755906f997f81138b
title: 3.2.4 Consistent Identification (AA)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/dev-accessibility-stnd/a11y-engineering-standards/guides/324-consistent-identification.md
canonical_url: https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/324-consistent-identification.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4adf4271978883dcaadc8752b4db89c304b51d584aefcbe960f56be50b67e7ac
---
# 3.2.4 Consistent Identification (AA)

This guide covers the requirements, testing protocol, and bug priority for Success Criterion (SC) 3.2.4 Consistent Identification, which requires that components with the same functionality within a set of web pages are identified consistently.

## Benefits

Success Criterion (SC) 3.2.4 Consistent Identification benefits users with cognitive disabilities, visual disabilities, and motor impairments. When components that perform the same function are labeled consistently across pages, users can build reliable mental models of how an interface works. Screen reader users in particular depend on accessible names to identify and interact with components. If the name of a control changes depending on which page they are on, users cannot predict or efficiently locate familiar functionality.

## Requirements

**note:** Although WCAG guidelines are applicable to mobile devices and desktop, these requirements and testing steps are mainly aimed at desktop environments.

### WCAG requirements

Components that have the same functionality within a set of web pages must be identified consistently.

- **Set of web pages:** A group of pages that share a common purpose and are produced by the same organization. At Salesforce, this includes all pages within an org, all pages within an Experience Cloud site, and all screens within a Flow.
- **Identified:** The accessible name of a component, which is its label, `alt` text, or ARIA name as exposed to assistive technology. It also applies to visual identification such as icons; icons that are repeated across pages and have the same functionality must be identified visually in the same way.

**Notes:**

- This SC does not require that components appear in the same location across pages. That is covered by [3.2.3 Consistent Navigation (AA)](https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/323-consistent-navigation.md).
- This SC does not require that an accessible name exist for a component. If no accessible name exists at all, that is a failure of [4.1.2 Name, Role, Value (A)](https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/412-name-role-value.md).
- Two components may look similar but perform different functions. In that case, different accessible names are correct and required, not a failure of this SC.

### Salesforce Accessibility Standards

No additional requirements.

**note:** Salesforce Accessibility Standards are specific requirements that go beyond the WCAG guidelines, but are required at Salesforce, and bugs get filed against them if not met.

## Best practices

- When building reusable LWC components, document the expected accessible name in the component API and treat it as part of the component contract, so that consuming page authors do not supply their own variations.
- When using `lightning-icon`, `lightning-button-icon`, or a `lightning-button` with an icon, establish a consistent value for the alternative-text or label property wherever that icon represents the same function across the application. Do not leave the naming to each page author's discretion.

**note:** Best practices are **strongly recommended** for new designs, features, or user stories, but bugs aren't filed against them.

## Testing protocol

**note:** This SC requires testing across multiple pages, not on a single page in isolation.

### Accessibility tree check (Chrome)

1. Identify components that appear on more than one page within the same application or site. Common examples include search controls, save/cancel buttons, navigation icons, close buttons in modals, and record action menus.
2. Right-click a component on one page and select **Inspect**.
3. In the **Accessibility** tab of Chrome DevTools, review **Computed Properties** and note the **Name** field.
4. Navigate to another page where the same component appears and repeat.
5. Confirm the name is the same on both pages. If the names differ, it is a bug.

### Screen reader testing

1. With a screen reader running, identify components that appear on more than one page within the same application or site. Common examples include search controls, save/cancel buttons, navigation icons, close buttons in modals, and record action menus.
2. Navigate to each page where the component appears and press Tab to reach it. Note the accessible name announced by the screen reader on each page.
3. Confirm the name is the same on both pages. If the names differ, it is a bug.

## Example bugs

- A search icon in the application header has alternative text of "Search" in one LWC and alternative text of "Find" in a different LWC used on another page of the same org.
- A reusable LWC component accepts its label as a public `@api` property, and different page authors have passed different strings (for example, "View details" vs. "See more") for what is functionally the same action.
- Multiple screens in a Flow have a forward navigation button. One screen labels it "Next" and another labels it "Continue," even though both advance the user to the next step.

## Not a bug

- If two components look similar but perform different functions, for example, a primary "Save" action and a secondary "Save as draft" action, different accessible names are correct and required.
- It is not a failure of this SC if a component's label includes additional context on certain pages (for example, "Delete contact" on a contact page and "Delete opportunity" on an opportunity page), provided the difference reflects a genuinely different object being acted on.

## Techniques and bug fix recommendations

- Test all pages in the set and inventory components that appear on more than one page. Align their accessible names so the same function uses the same label everywhere.

## Bug priority and impact levels

| **Impact level**                   | **Priority** | **Description**                                                                                                                                                                                                          |
| ---------------------------------- | ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Accessibility: Difficult to Finish | P2           | Components that have the same function (for example, Help icons, action buttons, and image links) are not consistently labeled or named across different pages or throughout a set of pages in a website or application. |

## Resources

- Success Criterion: [SC 3.2.4 Consistent Identification](https://www.w3.org/WAI/WCAG22/Understanding/consistent-identification.html)
- Deque University (requires login): [SC 3.2.4 Consistent Identification](https://dequeuniversity.com/class/wcag-conformance/interpreting/wcag/aa/3.2.4/)

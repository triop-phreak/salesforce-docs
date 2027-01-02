---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1f5eff1f50e0085ee5ea5c8e088302647752e590f11cefa69a1b8d06e4b2820a
title: 2.4.7 Focus Visible (AA)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/dev-accessibility-stnd/a11y-engineering-standards/guides/247-focus-visible.md
canonical_url: https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/247-focus-visible.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e53a7560407898146d0f66ee715eef520797ae511d4b6ec9eed4b12bffdd171f
---
# 2.4.7 Focus Visible (AA)

When any user interface component receives keyboard focus, a visible indicator must show which component is focused. This guide covers the benefits, requirements, best practices, testing protocol, and bug fix recommendations for Success Criterion (SC) 2.4.7 Focus Visible.

## Benefits

SC 2.4.7 Focus Visible benefits many user groups, including:

- Sighted people with motor disabilities who solely use the keyboard to interact with content and need a visible indicator of keyboard focus to know which element is currently focused.
- Users who have low vision and use screen magnifiers, who rely on a visible focus indicator to track their position as they navigate through interactive elements.
- Users with attention limitations or short-term memory limitations who benefit from being able to see which element has the current focus.
- Users with cognitive disabilities who may have difficulty tracking their location on a page without a visible focus indicator.

## Requirements

**note:** Although WCAG guidelines are applicable to mobile devices and desktop, these requirements and testing steps are mainly aimed at desktop environments.

### WCAG requirements

When any user interface component receives keyboard focus, there must be a visible indicator that shows which component is focused. The focus indicator must be visible to sighted users.

See [SLDS Global Focus Guidelines](https://www.lightningdesignsystem.com/2e1ef8501/p/92a50f-global-focus) for implementation guidance at Salesforce.

### Salesforce Accessibility Standards

No additional requirements.

**note:** Salesforce Accessibility Standards are specific requirements that go beyond the WCAG guidelines, but are required at Salesforce, and bugs get filed against them if not met.

## Best practices

For best usability, focus indicators should:

- Be consistent across the application so users can predict where focus is throughout their session.
- Not rely on color alone to indicate focus.
- Be clearly visible in both light and dark themes.

**note:** Best practices are **strongly recommended** for new designs, features, or user stories, but bugs aren't filed against them.

## Testing protocol

**note:** If you're keyboard testing on a Mac, you may need to enable keyboard accessibility settings first. See [Enabling Keyboard Accessibility on a Mac](https://dequeuniversity.com/mac/keyboard-access-mac).

We recommend testing focus indicators in different browsers and operating systems to ensure they remain visible across platforms.

1. Place your cursor in the URL bar to start. Then, press Tab on the keyboard to tab through the page.
2. As you tab through each interactive element, verify that there is a visible focus indicator on the currently focused element. If any interactive element has no visible focus indicator, it's a bug. Test all interactive elements, including:
   - Links
   - Buttons
   - Form fields (text inputs, checkboxes, radio buttons, select/dropdown fields)
   - Custom controls (menus, tabs, accordions, and so on)

**note:** The focus indicator needs at least a 3:1 contrast ratio against its background, but testing and bugs around contrast should be considered under [1.4.11 Non-Text Contrast](https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/1411-non-text-contrast.md).

## Example bugs

- An interactive element doesn't have any visible focus indicator, for example if focus indicators are suppressed in the CSS.
- Typically, disabled interactive elements aren't in the tab order and shouldn't receive focus. If they do for whatever reason, make sure that the focus indicator is visible.

## Not a bug

- It's not a bug if the focus indicator changes from the browser default, as long as the new indicator is visible. Different browsers and operating systems have different default focus indicators, and custom indicators are acceptable as long as they're visible.
- Disabled controls don't typically need to have a visible focus indicator, as they should usually not be in the tab order. (However, if a disabled control is in the tab order for any reason, it does require a visible focus indicator.)
- If an element isn't interactive and doesn't receive keyboard focus, it doesn't need a focus indicator.
- A clipped or partially obscured focus indicator isn't a bug under 2.4.7. As long as the focus is at least partially visible, it passes.
  - Focus indicators that become fully obscured (not partially) behind overlapping content are bugs under [2.4.11 Focus Not Obscured (Minimum)](https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/2411-focus-not-obscured-minimum.md).

## Techniques and bug fix recommendations

- Use native HTML elements wherever possible, as they come with default focus indicators built in.
- When creating custom controls, make sure they have a visible focus indicator by:
  - Using the `:focus` CSS pseudo-class to style focused elements.
  - Applying SLDS focus styles when working within Salesforce applications.
  - Using `outline` or `box-shadow` CSS properties to create visible focus indicators.
- Never remove the default browser focus indicator (`outline: none;`) without providing an alternative visible focus indicator.
- If you remove the default focus indicator for design reasons, replace it with a custom indicator using CSS. For example:
  - Use a contrasting outline or border
  - Use `box-shadow` to create a focus ring
  - Change the background color of the focused element
  - Use a combination of the above
- Make sure that focus indicators are visible in all states of the component (hover, active, and so on).

## Bug priority and impact levels

| **Impact level**             | **Priority** | **Description**                                                     |
| ---------------------------- | ------------ | ------------------------------------------------------------------- |
| Accessibility: Task Blocking | P1           | Keyboard interactive elements are missing a visual focus indicator. |

## Resources

- Success Criterion: [2.4.7 Focus Visible](https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html)

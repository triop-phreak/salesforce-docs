---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: db9b915a7027bea7338d3077a4839fd297e42e973dc4c27c7923df2a6ae542ff
title: 4.1.2 Name, Role, Value (A)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/dev-accessibility-stnd/a11y-engineering-standards/guides/412-name-role-value.md
canonical_url: https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/412-name-role-value.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d1a7d47a7c19b8ef92ab74bc8e29c760a8cb1e4f388d02efd82c6a1b3f5d285d
---
# 4.1.2 Name, Role, Value (A)

Success Criterion (SC) 4.1.2 Name, Role, Value requires that UI components have programmatically determinable names, roles, states, and values so users of assistive technology can understand and operate them. This guide covers the requirements, best practices, testing steps, example bugs, and fixes.

## Benefits

Success Criterion (SC) 4.1.2 Name, Role, Value benefits users of assistive technology (AT) such as screen readers or voice dictation software. When all components on the page have programmatically assigned names, roles, states, and values, users of AT can properly interpret, understand, and use controls.

This SC is particularly important when creating custom controls. Native HTML controls used to spec (such as `<button>` and `<input>`) have accessibility built in and are well supported by AT. Custom controls need special attention to their names, roles, states, and values to make sure they're correctly and clearly communicated to AT users.

**note:** Correct roles are analogous with visual affordances that indicate to users how a particular control should be operated. Examples include, but are not limited to, input types such as checkbox, combobox, list box, tree view, and so on. More information about valid ARIA roles can be found in the [W3C documentation on ARIA roles](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Roles).

## Requirements

**note:** Although WCAG guidelines are applicable to mobile devices and desktop, these requirements and testing steps are mainly aimed at desktop environments.

### WCAG requirements

All UI components must have programmatically determined names and roles. Where appropriate, states, properties, or values set by users can be set programmatically and include notification of changes available to assistive technology.

- The name and role of UI components must be programmatically determinable by assistive technologies.
- Values, states, and properties of UI components must be communicated by assistive technologies.
- Any change to states and properties of UI components must be communicated by assistive technologies.

### Salesforce Accessibility Standards

- Links are semantically controls that lead to a new location, for example a new page or another location on the same page. Buttons are controls that make something happen on the page, such as submitting a form or opening a modal. It is a bug to mix them up or to use links/buttons in inappropriate contexts, because the purpose of the control becomes misleading or confusing.

**note:** Salesforce Accessibility Standards are specific requirements that go beyond the WCAG guidelines, but are required at Salesforce, and bugs get filed against them if not met.

## Best practices

- Use native HTML controls rather than custom controls wherever possible, because accessibility is built in.

**note:** Best practices are **strongly recommended** for new designs, features, or user stories, but bugs aren't filed against them.

## Testing protocol

### Screen reader testing (primary)

Using a screen reader is the quickest and most thorough way to test SC 4.1.2 Name, Role, Value.

1. Enable a screen reader such as VoiceOver (on Mac) or NVDA (on Windows). See [Screen Reader Guide](https://doit.illinois.gov/initiatives/accessibility/testing/screen-reader-guide.html).
2. Go through all the interactive content on the page using the screen reader. Pay attention to the output from the screen reader as you go.
3. Verify the screen reader correctly announces each component's:

   - **Name**, such as a label for a form control or button, the name of the tab, or the label of a checkbox.
   - **Role**, such as button, link, checkbox, radio button, text field, tab, slider, or combobox.
   - **Value or state** (if applicable), such as selected, pressed, disabled, expanded/collapsed, on/off, text field's value, slider's numerical value, and so on.

   If any component's name, role, or value/state is missing or incorrect, it is a bug.

#### Screen reader announcements to look out for

This is not an exhaustive list, and the announcements of name, `role`, value, and state don't always occur in the same order for every screen reader, but here's some output to expect when testing these common controls with a screen reader:

- [**Button**](https://www.lightningdesignsystem.com/2e1ef8501/p/7733f8-buttons/b/74d5d4): The screen reader announces the `role` "button" and the accessible name of the button.
- [**Tab**](https://www.lightningdesignsystem.com/2e1ef8501/p/1152cf-tabs): The screen reader should announce that the control is a tab. The currently selected tab should also be announced as something like "selected" or "current tab."
- [**Checkbox**](https://www.lightningdesignsystem.com/2e1ef8501/p/980561-checkbox): The screen reader announces the checkbox, the name/label of the checkbox, and the state of the checkbox (for example, "checked" or "not checked").
- [**Radio button group**](https://www.lightningdesignsystem.com/2e1ef8501/p/2052d7-radio-button-group): The screen reader announces the group name. It also announces radio button, the label, and whether the option is selected (its state).
- [**Accordion control**](https://www.lightningdesignsystem.com/2e1ef8501/p/8488c4-accordion): Accordion controls are generally implemented as a button, so the screen reader will announce "button" and the name. In addition, the screen reader will announce the state of "expanded" or "collapsed" depending on the state of the accordion.
- **Text entry field** or [**Textarea**](https://www.lightningdesignsystem.com/2e1ef8501/p/11f590-textarea): The screen reader should announce that it's a text/edit field, the name/label of the field, and any text entered into the field (its state).
- [**Slider**](https://www.lightningdesignsystem.com/2e1ef8501/p/0176bc-slider/b/13dd46): Screen readers should announce the `role` of slider, the name of the slider, and the current value (for example 75%).
- [**Combobox**](https://www.lightningdesignsystem.com/2e1ef8501/p/31c42a-combobox/b/74d5d4): The label of the field and the `role` of combobox should be announced, along with its expanded/collapsed state. In addition, the currently selected option should be announced, and if the user moves through the options each menu option should be read aloud.
- **Disabled controls:** A disabled control should have the same announcements as the control typically has, with the addition of the state of disabled. (Since disabled controls should not take focus, to test this, you will need to use browse mode in the screen reader.)

### View the accessibility tree (secondary)

Using the Inspector tool to view the accessibility tree is a secondary way to inspect name, `role`, and value. However, using a screen reader is the best way to quickly gather all the information needed. In addition, sometimes screen readers will read something that does not show up in the accessibility tree (for example, off-screen text describing an element's state, or nested elements with ARIA attributes) so using the accessibility tree alone may not be enough. However, it can be helpful for spot checking.

1. In Chrome, locate the interactive element you want to inspect and right-click it. Select **Inspect**.
2. In the **Elements** tab, select the **Accessibility** sub-tab.
3. View name, `role`, and value information for the inspected element under **Computed Properties**. In the below screenshot, the image has a `role` of "Image" and a name of "Salesforce Home". If the name, role, or value is missing or incorrect in the accessibility tree, it is a bug.

![Screenshot indicating how to use the Chrome inspector tool to view the accessibility tree](https://developer.salesforce.com/docs/media/412-chrome-accessibility-tree.png)

## Example bugs

- A control is lacking an accessible name.
- A control does not communicate its value, state, or `role` to assistive technology.
- A selected item (such as a checkbox, radio button, or tab) is not announced as selected by assistive technology.
- A link control is used where a button should be.
- A button control is used where a link should be.
- An iframe is missing a meaningful title (using the `title=""` attribute).
- An accordion or other expandable and collapsible widget does not properly announce expanded or collapsed with AT.
- ARIA roles used are not appropriate for the expected behavior of the component.
  - For example, a combobox is an input field with an associated popup. If a text area has no associated popup, it should not have an ARIA `role` of combobox.
- Items that appear in the sequential tab order are descendants of an element that has an attribute of `aria-hidden="true"`, or themselves have the `aria-hidden` attribute set to true.
- A modal dialog does not have an accessible name. (Recommend using `aria-labelledby` pointing to the heading of the modal dialog.)

## Not a bug

- Screen reader does not say "selected" for the currently focused item, when `aria-selected` is set to true.
- Screen reader does not indicate the `role` of a control contained within the cell of a datatable, when focus is placed on the cell itself, and not the specific control.
- This SC does not deal with the visual appearance of controls, for example, a control that visually is styled as a button but acts as a link. As long as it is semantically correct, that passes.

## Techniques and bug fix recommendations

- Follow the guidance under the **Accessibility** tab in the [Salesforce Lightning Development System](https://www.lightningdesignsystem.com/2e1ef8501/p/85bd85-lightning-design-system-2) blueprints.
- Follow component guidance in the [ARIA Authoring Practices Guide (APG)](https://www.w3.org/WAI/ARIA/apg/).
- When a table with `role="grid"` has context provided by visible labels (such as headings before the grid or within a modal), the accessible name should be linked to the grid using `aria-labelledby`.
  - If there is no visible label provided for the grid, use `aria-label` for its accessible name.

## Bug priority and impact levels

| **Impact level**                   | **Priority** | **Description**                                                                                                                         |
| ---------------------------------- | ------------ | --------------------------------------------------------------------------------------------------------------------------------------- |
| Accessibility: Task Blocking       | P1           | Interactive elements (for example, navigation items, buttons) use images without text alternatives (buttons, links that are image only) |
| Accessibility: Difficult to Finish | P2           | An interactive iframe does not contain a title, or the title does not have meaningful information.                                      |
| Accessibility: Task Blocking       | P1           | Interactive elements do not communicate their name, `role`, and/or current state to assistive technology.                               |
| Accessibility: Difficult to Finish | P2           | Selected item not announced as selected by the screen reader                                                                            |
| Accessibility: Difficult to Finish | P2           | A modal dialog does not have an accessible name.                                                                                        |
| Accessibility: Limited Impact      | P3           | A table with `role="grid"` lacks an accessible name.                                                                                    |

## Resources

- Success Criterion: [4.1.2 Name, Role, Value](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html)
- Deque University (requires login): [WCAG 2.2 Conformance Testing Methodology SC 4.1.2 Name, Role, Value](https://www.w3.org/TR/wai-aria-1.2/)
- [ARIA Authoring Practices Guide (APG)](https://www.w3.org/WAI/ARIA/apg/)
- [Accessible Rich Internet Applications (WAI-ARIA) spec](https://www.w3.org/TR/wai-aria-1.2/)

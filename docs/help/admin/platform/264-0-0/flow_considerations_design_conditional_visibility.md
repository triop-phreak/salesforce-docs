---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 81ae50b5fcdec338b60b6bae368262303fb82e879be191682a7a792854c41f98
title: Flow Conditional Visibility Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_considerations_design_conditional_visibility.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_considerations_design_conditional_visibility.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d8ad81bffdcf9b2acc462e9b98b143ba91b059a6c3aa74fcebdf31c6cae44ae4
description: Before you set visibility for a screen component, understand the behavior of conditional visibility in flows.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Flow Conditional Visibility Considerations

Before you set visibility for a screen component, understand the behavior of conditional visibility in flows.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

## Null and Empty Strings

A `null` value is evaluated the same way as a `{!$GlobalConstant.EmptyString}`.

## Unsupported Data Types and Operators

- These operators aren’t supported in conditional visibility.
    - Was Visited
    - Was Set
- These data types aren’t supported in conditional visibility, but you can reference attributes and fields.
    - Apex-defined data types
    - Record variables
- You can’t reference these results in conditional visibility.
    - Results of Apex-defined invocable actions
    - Results of a flow referenced by the current flow with the Subflow element
- Any screen input component with **Manually assign variables (advanced)** selected isn’t available as a resource for conditional visibility on the same flow screen.
- Text that has merge fields included isn’t supported in values. Merge fields on their own are supported.
- The Is Null operator is supported for Boolean screen components, such as Checkbox and Toggle, only in flows that run in API version 64.0 and later.

## Collection Variables

Collection variables aren't supported in conditional visibility rules, including Text and Record collections.

To show or hide a component based on the values in a Text collection, use a formula that checks the serialized collection as a string. Use this workaround only for Text collections. Formulas in conditional visibility rules are supported in API version 68 and later. For example, to show a component only when files are uploaded:

```
IF( LEN( {!myUploadedfile.ContentDocumentIds} ) > 1, true, false)
```

The collection serializes as a string of comma-separated IDs, not brackets, so an empty collection has a length of 0.

## Text Templates and Formulas

- Initial values are evaluated in text templates and formulas.
- Changes based on user input aren’t evaluated.

## Hidden Screen Input Components

- Screen input components hidden by conditional visibility aren’t required when a user runs the flow, even if `Required` is set to {!$GlobalConstant.True}. When the component appears to the user, it’s treated as required.
- If a screen input component is hidden because it doesn’t meet conditional visibility requirements, its value is set to null. But hidden picklists in a Dependent Picklists component aren’t set to null unless the entire Dependent Picklists component is hidden.
- In an Update Records element, if you update a field by using the value of a hidden screen component, the field value is set to blank. Instead, update the field by using a Formula resource that checks if the field is blank before setting the field value. For example, use this formula.
    
    ```
    IF( ISBLANK( {!myTextField} ), {!myOriginalFieldValue}, {!myTextField})
    ```
- When you define a condition to set component visibility, you can specify a variable as the resource value. The variable can traverse up to three object fields, for example, Contact.Account.Owner.
- If a hidden component becomes visible after the screen is revisited or has a validation error, the default text for the component isn't shown.

## Sections and Conditional Field Visibility

If a section’s visibility conditions reference a component contained within the section, the entire section is hidden. If a section’s visibility conditions reference a component visibility condition and the visibility conditions evaluate as true, the section is visible.

## Focus

When screen components or their parts are rendered after the screen is initially displayed, they’re never focusable. For example, if a component asynchronously fetches a list of tasks to display, the focus can’t be set to any of the tasks. If a screen component uses conditional visibility and appears only after user input, the focus can’t be set to any part of the screen component.

## Circular Logic

Avoid circular logic in your conditions, which can result in poor performance, strange behavior, or an error when your flow is run.

## Related Record Fields

Related record fields in your field visibility conditions work only for Lookup fields that have a value set when entering the screen.

## Commas in Condition Values

If your condition value contains a comma, add a quotation mark at the beginning and the end of the value. For example, “Email, Phone, and Social Media”.

## Performance

For the best performance, minimize the number and complexity of conditional visibility conditions on your screen components and record fields. There are other ways to control what screen components and record fields your screen flow users have access to view or update.

- Use a [Section component](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_screencmp_section.htm&release=264.0.0&type=5 "Organize screen components and record fields to give your users a better experience."). If you need multiple screen components or record fields to be visible using the same logic, put them in a Section component. Then, set the conditional visibility on the Section component, instead of on each component or field.
- Use the component’s Disabled attribute instead of conditional visibility. If you don’t want your screen flow users to fill out a screen component’s input fields, but it’s OK for them to see the fields, you can disable the component input fields. Set the screen component’s Disabled attribute by selecting a resource with a Boolean value. For example, set the Disabled attribute to a Formula resource that evaluates to `true` if another screen component is empty.
- Use reactive formulas or [Screen Actions](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_screen_flow_screen_actions.htm&release=264.0.0&type=5 "Screen actions make your screen elements dynamic by using an autolaunched flow to retrieve or process data. Screen actions reduce the need for you to add elements between screens and reduce the need for users to switch between screens to observe data updates. Because users click though fewer screens, they can finish a screen flow faster. Also, users benefit from screens that react to their interactions, increasing their engagement."). If you want to conditionally hide and set the default value of a screen component dynamically, depending on the value of another screen component, you don’t add a screen component for each value. Instead, use a single conditionally visible screen component and use a reactive formula or screen action to populate the default value. See [Reactive Screen Flow Formula Operators](https://help.salesforce.com/s/articleView?id=platform.flow_build_reactive_screen_flow_formula_operators.htm&release=264.0.0&type=5 "A subset of the formula operators supported in screen flows support reactivity.").

#### See Also

- [Conditionally Show Screen Components](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_screen_conditional_visibility.htm&release=264.0.0&type=5 "You can control when screen components appear based on conditions you set with conditional visibility.")
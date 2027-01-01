---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ea7b09e0d8b641d1a458a84953db4c6b34dcbbc422470b27242effe897b61a1b
title: Improve Data Quality by Validating User Input
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_ref_elements_screen_validate.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_screen_validate.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 138f3368a8317b2cb5f497778897bca4ec47ade83d42a00d33ef59a2741c1f3b
description: Screen flows are great at reducing manual data entry but it's important that the data you collect is error-free. Make sure your screen flow users are entering information correctly by validating their input.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Improve Data Quality by Validating User Input

Screen flows are great at reducing manual data entry but it's important that the data you collect is error-free. Make sure your screen flow users are entering information correctly by validating their input.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d143878e63">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d143878e63 ">To open, edit, create, activate, or
                deactivate a flow using all flow types, elements, and features available in Flow
                Builder, including AI:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d143878e63 ">Manage Flow</td>

            </tr>
          </tbody>
        </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note You don't need to be an admin to have the Manage Flow permission. Ask your admin to add it to your profile or permission set.

Screen elements and screen components have some built-in user input validations for your screen flows at run-time. If you want to check for more than the standard validations, create custom validations for user input. To create a custom validation, use a Boolean formula to check the user input and a custom error message to guide the user.

## Standard Validation for Screen Elements

If the user leaves a required field blank, the flow shows the default standard error message, even if you set a custom error message on that screen component.

## Standard Validation for Screen Components

The standard validation varies, depending on the screen component. For example, the Number screen component allows only numbers. Review the standard validation for screen components. If a screen component isn’t in the table, it doesn’t have built-in validation.

Screen Components with Built-in Validation  
| Screen component | Validation description |
| --- | --- |
| Currency | Only numbers allowed |
| Email | Email format (test@email.com) |
| Number | Only numbers allowed |

## Custom User Input Validation

If the standard validation doesn’t work for your situation, you can create a custom user input validation. The custom validation uses a formula resource with a formula that checks for the user input in the format that you want. The formula expression must return a Boolean value (`true` or `false`). If the formula expression evaluates to `true`, the user input is valid. If the formula expression evaluates to `false`, the user input is invalid and your custom error message appears below the component.

Learn more about creating custom validation in [Create Custom User Input Validation](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_screen_validate.htm&release=264.0.0&type=5 "Add input validation to a flow screen component in a screen flow.")

## When a Custom Validation Error Message Displays

The validation can occur after the user clicks a button to move away from the screen, or as soon as the user enters something incorrect. The default is to validate when a navigation button is clicked.

To check the user's input right after they start typing something incorrectly, you can reference screen components on the same screen in the validation formula

Tips for Creating Custom Validations

- In regular expressions, use a double backslash to escape any characters that start with a slash. For example, `\d` becomes `\\d`.
- For a component to reference itself in the Validate Input section, you must click away from the component configuration pane after you add it to the screen. This saves its state before you attempt to reference it.

## Custom Validation Considerations

- Validating record collections or Apex-defined type collections isn’t supported.
- Is Blank and Is Null operators aren’t supported in input validation formulas.
- At run time, if a user leaves a component blank, the component's value isn't validated for these components: Checkbox, Checkbox Group, Choice Lookup, Currency, Date, Date & Time, Long Text Area, Multi-Select Picklist, Number, Password, Picklist, Radio Buttons, Text.
- If the validation formula references a resource on the same screen element as the formula, some formula functions aren't supported. For example, REGEX. For a list of supported formula functions, see [Reactive Screen Flow Formula Operators](https://help.salesforce.com/s/articleView?id=platform.flow_build_reactive_screen_flow_formula_operators.htm&language=en_US&type=5).
- If a validation formula references a resource on the same screen element as the formula, some validation functionality won't work as expected until the formula evaluates true and back to false.

## Create Custom User Input Validation

Add input validation to a flow screen component in a screen flow.

1. Open the Flows list view.
    
    - From the Automation app, select the **Flows** tab.
    - From the **Flows** tab in any Lightning app, click the actions menu and select **Open Flow**.
    - From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
    
    Note that the Automation app and Flows tab options don't require Setup access.
2. Create a screen flow.
    - From the Automation app or the Flows tab, select **New** | **Screen Automations** | **Screen Flow**.
    - From Setup, click **New Flow** | **Screen Automations** | **Screen Flow**.
3. Add a Screen element.
    1. Click \[Add element plus icon\], and select Screen.
    2. For Label, enter a descriptive name. For example, Collect Contact Details.
        
        The API name autofills.
    3. For Description, enter a helpful description of what the element does. For example, Collects information about the contact to create.
4. In the Validate Input section, define the values allowed for the component by entering a Boolean formula. In the formula, reference the correct output for the component.
    - If the component has one output, reference the component itself. For example, for a Text component labeled Cancellation Reason, reference `{!Cancellation_Reason}`.
    - If the component has multiple outputs, reference the specific output of the component. For example, for an Email component labeled Contact Email, reference `{!Contact_Email.value}`.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_example.png)

Example

Example 1: This formula validates the format of a zipcode in a Text component.

```
REGEX({!Zipcode},"\\d{5}(-\\d{4})?")
```

![The Validate Input section of a text component showing the formula that validates a zip code and the custom error message "Enter a valid zip code." entered in the Error Message section.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_ref_elements_screen_validate_create_1.png)

![The text component as it shows to a user with an invalid zip code of "123" and the error message "Enter a valid zip code." displayed under the field.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_ref_elements_screen_validate_create_2.png)

Example 2: This formula validates that a user uploaded at least one file in a File Upload component.

```
NOT({!fileUpload.contentDocIds} = "[]")
```

![The Validate Input section of a file upload component showing the formula that validates that at least one file was uploaded and the custom error message "Upload at least 1 document." entered in the Error Message section.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_ref_elements_screen_validate_create_3.png)

![The file upload component as it shows to a user missing at least one file and the error message "Upload at least 1 document." displayed under Upload Files button.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_ref_elements_screen_validate_create_4.png)

#### See Also

- [Formula Operators and Functions by Context](https://help.salesforce.com/s/articleView?id=platform.customize_functions.htm&language=en_US)
- [Flow Formula Considerations](https://help.salesforce.com/s/articleView?id=platform.flow_considerations_design_formulas.htm&release=264.0.0&type=5 "When you use a formula in a flow, such as in a formula resource, entry condition, collection filter, or screen input validation, understand how formulas behave.")
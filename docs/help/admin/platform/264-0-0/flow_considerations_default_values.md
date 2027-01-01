---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 138c84e0aeaa31dd89456217bb524981a1cf2cdc3da5b187f75f888397140310
title: Considerations for Flow Choice Component Default Values
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_considerations_default_values.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_considerations_default_values.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d67d537e364d214bab7b524909b090accc6815f8454ca04d0b9687c2219d8dee
description: Important behaviors and limitations to understand when setting default values for choice components in screen flows.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Considerations for Flow Choice Component Default Values

Important behaviors and limitations to understand when setting default values for choice components in screen flows.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

The Default Value field appears under the choice options list when you add at least 1 choice. For the Default Value field, specify a picklist value or another flow resource, such as a variable, a field on a record variable, and a manually entered value. You can select any compatible type reference for the flow. You can use a value from a record as the default value, which applies to picklist choices or record choices.

When you save and run a flow, the default value determines which options are preselected. None of the choice options are duplicated, and the order of the choices is retained.

## Flow run time behavior for a default choice option

At run time, Salesforce preselects a choice when the Choice Value matches the component’s default value. When the default value references a flow resource, Salesforce resolves that reference before matching. When you save and run the flow, the default value is preselected in the resulting list of choices.

| If your default value is... | Then at run time Salesforce preselects choice options based on... |
| --- | --- |
| A choice resource that’s included in the list of choice options for the component | A match for the selected choice’s API name. |
| A choice resource that’s _not_ included in the list of choice options for the component | The resolved value of the choice resource. If a given choice’s value matches the resolved default value, then that choice is selected. |
| Another resource in the flow such as a reference to a record variable from a Get Records element | The resolved value of the flow resource. If a given choice’s value matches the resolved default value, then that choice is selected. |
| A manually entered value | The manually entered value. If a given choice’s value matches the manually entered value, then that choice is selected. |

For choice components that let the user select a single option, such as Picklists and Radio Buttons, Salesforce preselects the first choice that matches:

![Radio buttons with one choice selected](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_builder_default_value_choice_components_selecting_picklist_choice_warm_radiobuttons.png)

For choice components that let the user select multiple options, like Multi-Select Picklists and Checkbox Groups, Salesforce preselects every choice that matches:

![A checkbox group with two preselected choices](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_builder_default_value_choice_components_selecting_picklist_choice_WarmHot_Checkboxes.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note When you don’t specify choice values for the choice options in the component and the default value is one of those choices, then all choices are preselected at run time. The reason is that the default value of the entered choice is null and that value matches the null value for all the choice options in the component.

## Multiple default values for a choice component

To specify multiple default values for choice components that let the user select multiple options, separate the values with semicolons. If the resolved default value includes semicolons, like Red;Blue, Salesforce treats each value as a separate default.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_example.png)

Example Consider a screen flow that allows users to make their color selections at run time. The screen flow contains a checkbox group component in a screen element. The checkbox group component lets users select multiple options and has three choice resources.

- Choice 1
    - API Name: Choice\_Red
    - Choice Label: Red
    - Choice Value: Red
- Choice 2
    - API Name: Choice\_Blue
    - Choice Label: Blue
    - Choice Value: Blue
- Choice 3
    - API Name: Choice\_Green
    - Choice Label: Green
    - Choice Value: Green

![The Default Value field on the Checkbox Group component is highlighted, with the default values set to Red;Blue.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/automate_flow_builder_multiple_defaults_choice_cmp.png)

Because the Default Value field is set to Red;Blue, Salesforce preselects every choice with a value of Red or Blue at run time.

![The Color Picker screen flow at run time, with the color options Red and Blue preselected.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/automate_flow_build_color_picker_output.png)

Setting choice values that contain semicolons can cause issues with multi-select value matching behavior. If a choice's value is an exact match, like **Red;Blue**, then Salesforce doesn’t preselect it. For example, if you change the choice value for the Red choice to Red;Blue and enter Red;Blue in the Default Value field of the checkbox group component, then Salesforce doesn’t preselect both Red and Blue color options at run time as expected.

![The Choice Value field in the Edit Choice window is set to Red;Blue.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/automate_flow_build_choice_value_with_semi_colon.png)

If you configure a choice component with multiple records, use a variable whose value resolves to the record ID for each record, and separate the IDs with a semicolon.

## Default values from collection choice sets

A flow doesn’t populate a collection choice set when a screen is first rendered. If you reference a value from a collection choice set as the default value of a choice component, the default value is null when the screen loads. To trigger the screen to reload and display the default value at run time, reference the value on the same screen or wrap the value in a formula.

If you use a variable that holds the default value for the collection, make sure the variable is used on the same screen as the component that uses the choices.

To wrap the value in a formula, create a formula resource in your flow. The formula can manipulate or combine values to produce the default value. For example, if you have two variables, var1 and var2, and you want to set the default value in the collection choice set to both, create this formula: {!var1} & ";" & {!var2}. This formula concatenates var1 and var2 with a semicolon in between. For more information, see [Formula Operators and Functions by Context](https://help.salesforce.com/s/articleView?id=platform.customize_functions.htm&type=5&language=en_US).

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_example.png)

Example Consider a screen flow that displays all accounts in the org in a multi-select picklist and preselects the **Acme** account and accounts where the industry type is Technology.

![A flowchart outlines a process to get all accounts and find technology accounts.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/automate_flow_build_collection_choice_set_example.png)

The flow uses the Get Records element to retrieve all accounts and stores the retrieved accounts in a variable called varAllAccounts. The flow then loops through each of these accounts to check if the industry type for the account is Technology. For accounts where the industry type is Technology, the flow adds the account name to another variable called varTechnologyAccounts.

The flow has a formula resource called Test and uses the formula SUBSTITUTE( MID({!varTechnologyAccounts}, 2, LEN({!varTechnologyAccounts}) - 2), ",", ";" ) to separate the comma separated list of technology accounts into a semi-colon separated list.

The flow has a second formula resource called varPreselectDefaults that concatenates the semi-colon list separated list of technology accounts with Acme. Here’s the formula {!Test} & ";" & "Acme".

![An Edit Formula window where API name and formula is specified.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/automate_flow_build_formula_resource.png)

The flow uses a collection choice set resource called AccountChoices that has these field values.

 
| field | value |
| --- | --- |
| Collection | {!varAllAccounts} |
| Choice Label | Account Name |
| Choice Value | Account Name |
| Data Type | Text |

![An Edit Collection Choice Set window where the API name, collection, choice label, and choice value are specified.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/automate_flow_collection_choice_set.png)

The last element in the flow is a screen element. A multi-select picklist component that’s added to this screen element has these field values.

 
| field | value |
| --- | --- |
| Choice | {!AccountChoices} |
| Default Value | {!varPreselectDefaults} |

![The Edit Screen window displaying the screen properties for a multi-select picklist component.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/automate_flow_build_multi_select_picklist.png)

At run time, the flow preselects the **Acme** account and all other accounts where the industry type is Technology.

![At run time, a multi-picklist component displays preselected account choices. Acme, QuantumEdge Inc., and Pixel Perfect.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/automate_flow_build_ccs_with_defaults.png)
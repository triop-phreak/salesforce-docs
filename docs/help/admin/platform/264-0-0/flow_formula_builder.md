---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 67441852e8776a646e8a3a1536d29e0de5a35f6c2747e12069dd8e47f0f66cde
title: Creating Flow Formulas with Flow Formula Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_formula_builder.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_formula_builder.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6c005e001658b052f9937ab60fb9ffb795e9ddb3f27cde69c551068ef68d12d7
description: You can use Flow Formula Builder to build an expression in Formula-type resources or in the Collection Filter or Start elements of a record-triggered flow. To build your expression, select from a list of functions and operators. To catch errors as you work, check the formula syntax for each expression.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Creating Flow Formulas with Flow Formula Builder

You can use Flow Formula Builder to build an expression in Formula-type resources or in the Collection Filter or Start elements of a record-triggered flow. To build your expression, select from a list of functions and operators. To catch errors as you work, check the formula syntax for each expression.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d220679e66">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d220679e66 ">To open, edit, create, activate, or
                deactivate a flow using all flow types, elements, and features available in Flow
                Builder, including AI:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d220679e66 ">Manage Flow</td>

            </tr>
          </tbody>
        </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note You don't need to be an admin to have the Manage Flow permission. Ask your admin to add it to your profile or permission set.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_example.png)

Example

- Automate a process for opportunity records where the close date changed for US-based accounts that have more than 100 employees.
    
    In the Start element of a flow that runs when an opportunity record is updated, use this formula:
    
    ```
    AND(ISCHANGED({!$Record.CloseDate}),
       {!$Record.Account.BillingCountry} = "United States",
       {!$Record.Account.NumberOfEmployees} > 100)
    ```
- Automate a process for new case records for Premier support accounts in North America and Europe that have revenue of over US$1,000,000.

#### See Also

- [_Trailhead_: Flow Builder Logic](https://trailhead.salesforce.com/content/learn/modules/flow-build-logic)
- [Examples of Advanced Formula Fields](https://help.salesforce.com/s/articleView?id=platform.useful_advanced_formulas.htm&language=en_US)

## Create Formulas in the Flow Start Element with Formula Builder

You can use Flow Formula Builder to build an expression in the Start element of a Record-triggered Flow. To build your expression, select from a list of functions and operators. To catch errors as you work, check the formula syntax for each expression.

1. Edit the Start element in a Record-Triggered flow.
2. Select the object with records that trigger the flow.
3. Select when to trigger the flow.
4. In the Set Entry Conditions section, set Condition Requirements to **Formula Evaluates to True**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)
    
    Note The formula must evaluate to a Boolean value (TRUE or FALSE).
5. Insert a resource, such as a field on the triggering record (`$Record`), a flow variable, or a global variable.
    - You can add more than one resource to an expression.
6. Insert a function.
    - To see a list of functions, click **Insert a function**.
    - To filter functions by category, select the **All Functions** dropdown and choose the category.
7. Select an operator from the dropdown.
8. Complete the expression.
9. After you build each expression, click **Check Syntax**. The formula builder shows one error at a time.
10. Complete the configuration for the Start element.
11. Click **Done**.
12. Save your work.
    
    ![Start element configuration screen](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_formula_builder_start.png)

## Create Formulas in the Flow Collection Filter with Formula Builder

You can use Flow Formula Builder to build an expression in the Collection Filter element of a flow. To build your expression, select from a list of functions and operators. To catch errors as you work, check the formula syntax for each expression.

1. Add an element to a flow.
2. Select **Collection Filter**.
3. Edit the generated **Label** if needed. Flow Builder generates it based on the element's configuration, and the **API Name** populates based on the label.
4. Select a collection.
5. In the Apply Filter Conditions section, set Condition Requirements to **Formula Evaluates to True**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)
    
    Note The formula must evaluate to a Boolean value (TRUE or FALSE).
6. Insert a resource, such as a flow variable, a global variable, or the current-item variable for the collection.
    - You can add more than one resource to an expression.
    - To reference the record that the filter is evaluating, use the current-item variable. For example, in a Collection Filter element named FilterLeads, use `{!CurrentItem_FilterLeads.IsConverted}`.
7. Insert a function.
    - To see a list of functions, click **Insert a function**.
    - To filter functions by category, select the **All Functions** dropdown and choose the category.
8. Select an operator from the dropdown.
9. Complete the expression.
10. After you build each expression, click **Check Syntax**. The formula builder shows one error at a time.
11. Click **Done**.
12. Save your work.
    
    ![Collection filter configuration screen](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_formula_builder_collection_filter.png)

## Create Formulas in Flow Formula-type Resources with Formula Builder

You can use Flow Formula Builder to build an expression in Flow Formula-type resources. To build your expression, select from a list of functions and operators. To catch errors as you work, check the formula syntax for each expression.

1. In Flow Builder, open the Toolbox, and on the Manager tab, click **New Resource**.
2. From the Resource Type dropdown, select **Formula**.
3. Enter an **API Name**.
4. Select the **Data Type**.
5. If you selected Number or Currency, enter the number of **Decimal Places**.
6. In the **Formula** field, build your expression.
7. Insert a resource, such as a variable, a constant, or a global variable.
    - You can add more than one resource to an expression.
8. Insert a function.
    - To see a list of functions, click **Insert a function**.
    - To filter functions by category, select the **All Functions** dropdown and choose the category.
9. Select an operator from the dropdown.
10. Complete the expression.
11. After you build each expression, click **Check Syntax**. The formula builder shows one error at a time.
12. Click **Done**.
13. Save your work.
    
    ![Formula-type resource configuration screen](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_formula_builder_formula_resource.png)

#### See Also

- [Start Element](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_start.htm&release=264.0.0&type=5 "Connect the Start element to the flow element that you want to run first at run time. In an autolaunched flow, you can open the Start element to add a trigger that launches the flow. Without a trigger, you must set up other things to invoke the autolaunched flow, such as custom buttons, processes, Apex classes, or Einstein Bots.")
- [Collection Filter Element](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_filter.htm&release=264.0.0&type=5 "Apply criteria to a collection, and then output a new collection that contains only the items that meet the criteria.")
- [Formula Resource](https://help.salesforce.com/s/articleView?id=platform.flow_ref_resources_formula.htm&release=264.0.0&type=5 "Calculate a value when the formula is used in the flow.")
- [Flow Formula Considerations](https://help.salesforce.com/s/articleView?id=platform.flow_considerations_design_formulas.htm&release=264.0.0&type=5 "When you use a formula in a flow, such as in a formula resource, entry condition, collection filter, or screen input validation, understand how formulas behave.")
- [Formula Operators and Functions by Context](https://help.salesforce.com/s/articleView?id=platform.customize_functions.htm&language=en_US)
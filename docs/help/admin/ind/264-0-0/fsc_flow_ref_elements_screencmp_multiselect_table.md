---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d4a93dcda8f9155d382cb74361a751b5c2d10e093fec5ea7d7ca944b941fdba9
title: "Flow Screen Input Component: Multi-Select Table"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_flow_ref_elements_screencmp_multiselect_table.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_flow_ref_elements_screencmp_multiselect_table.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d5be65900d0c38d663a541e7ce5dd7deb4e6e844b861189da431e5813b192fc5
description: Display a table with a checkbox next to each row in the table. A user can select one or more rows in the table.
products:
  - Financial Services
release: "264"
---
# Flow Screen Input Component: Multi-Select Table

Display a table with a checkbox next to each row in the table. A user can select one or more rows in the table.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![A multi-select table component with five rows](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/flows/fsc_flow_multiselect_table.png)

For information about adding screen components to your flow screen, see [Screen](https://help.salesforce.com/articleView?id=flow_ref_elements_screen.htm&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note This screen component requires Lightning runtime.

## Configure the Multi-Select Table Component

You can select resources from the flow, such as variables or global constants, or you can manually enter a value.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:24%">
          <col style="width:76%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d36059e97">
              <strong>Attribute</strong>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d36059e103">
              <strong>Description</strong>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d36059e97 ">
              <samp class="parmname">Columns</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36059e103 ">
              <p>Required. Defines columns for the table.</p>
              <p style="margin-bottom:0;">Add a Text collection variable that
                contains a list of field API names that you want to include in the table.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d36059e97 ">
              <samp class="parmname">Records</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36059e103 ">
              <p>Required. Defines rows for the table.</p>
              <p>Add a Text collection variable that contains a
                list of record IDs that you want to include in the table.</p>
              <p style="margin-bottom:0;">Ensure that the variable contains at least one record ID. Otherwise, the component shows
                an error message when you run the flow.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d36059e97 ">
              <samp class="parmname">Editable Column</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36059e103 ">
              <p>Enter the API name of the column that you want to be editable in the table.
              </p>
              <p style="margin-bottom:0;">You can have only one editable column, and it must be one of the columns that you entered
                in the Columns field.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d36059e97 ">
              <samp class="parmname">Error Messages</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36059e103 ">Add a Text variable to store error messages returned by the component.</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d36059e97 ">
              <samp class="parmname">Selectable Rows</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36059e103 ">If it’s set to <kbd>$GlobalConstant.True</kbd>, the rows in the table are
              selectable. By default, it’s set to <kbd>$GlobalConstant.False</kbd>.</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d36059e97 ">
              <samp class="parmname">Selected Records</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36059e103 ">
              <p>Add a Text collection variable to store the selected records.
              </p>
              <p style="margin-bottom:0;">To access individual record IDs, create a loop that iterates
                over this collection variable.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Store the Multi-Select Table Component’s Values in the Flow

The flow stores values automatically. If you store values manually, store the attribute’s output value in a variable.

To store values manually, select **Manually assign variables (advanced)**.

All attributes are available to store in flow variables, but the Selected Records attribute is the most likely attribute to store.

To store the records that the user selected, map the Selected Records attribute to a text collection variable.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_tip.png)

Tip By default, screen components that run on Lightning runtime version 58 and prior have no memory. If a user enters a value, and then does one of the these, the value is lost. a) Navigates to another screen and returns to the component’s screen. b) Pauses the flow then resumes it. c) Navigates to the next screen and triggers an input validation error.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_tip.png)

Tip Setting the attribute enables a flow to remember the value. The flow stores the value automatically. If you store values manually, store the attribute’s output value in a variable.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_example.png)

Example

In a Dispute Transactions flow, a table shows all the transactions for the selected financial account. Users can select one or more transactions that they want to dispute.

1. Define the columns for the table.
    1. Create a Text collection variable.
    2. Use an Assignment element to assign the API names of the fields to the Text collection variable. The fields must be from the same object. Add the fields in the order in which you want them to appear in the table.
        
        ![Edit Assignment window](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/flows/fsc_flow_define_columns.png)
    3. Connect the Assignment element at the appropriate place in the flow.
2. Define the rows for the table.
    
    1. Create a Record collection variable.
    2. Use a Get Records element to populate the Record collection variable with the records that you want to include in the table.
    3. Create a Text collection variable.
    4. Create a loop that iterates over the Record collection variable to fetch individual record IDs. Within the loop, use an Assignment element to add the fetched record IDs to the Text collection variable.
    5. At the end of the loop, use the Text collection variable as an input to the table.
    
    When a user runs the flow, the table shows all the transactions for the financial account that the user selects.
    
    ![A multi-select table component with two rows selected](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/flows/fsc_flow_dispute_transactions.png)

#### See Also

- [Flow Screen Components Provided in Financial Services Cloud](https://help.salesforce.com/s/articleView?id=ind.fsc_flows_admin_custom_screen_components.htm&release=264.0.0&type=5 "Financial Services Cloud provides screen components that extend the types of input fields available in flow screens.")
- [Provided Flow Screen Components](https://help.salesforce.com/articleView?id=flow_ref_elements_screencmp.htm&language=en_US)
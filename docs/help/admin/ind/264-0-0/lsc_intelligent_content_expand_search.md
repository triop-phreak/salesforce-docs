---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ba1402780d672ac852e64add056ebe125a1bf593365cd2af0ce38406194f40c3
title: Expand Presentation Search Capabilities
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_intelligent_content_expand_search.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_intelligent_content_expand_search.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 899223a9486371a1a23fbde5635a4ee72e3c036849d99bcef18ccc2bc43f641f
description: Extend search results to make it easier for users to find presentations in the content library. Set up a custom text field to store searchable values, and use a record-triggered flow to populate it. In the content library, users can search by page properties, linked products, and key messages.
products:
  - Life Sciences
release: "264"
---
# Expand Presentation Search Capabilities

Extend search results to make it easier for users to find presentations in the content library. Set up a custom text field to store searchable values, and use a record-triggered flow to populate it. In the content library, users can search by page properties, linked products, and key messages.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d239480e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d239480e66 ">To create or change custom fields:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d239480e66 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d239480e66 ">To open, edit, create, activate, or deactivate a flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d239480e66 ">Manage Flow</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d239480e66 ">To adjust presentation settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d239480e66 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

On presentation page product records, the product field is a polymorphic relationship field. The related record can be from either the Product object or the Life Science Marketable Product object. You can’t use polymorphic fields directly in formula fields. Instead, use a flow to:

- Retrieve related products and messages.
- Concatenate values, such as page name, product name, product message, and product ID.
- Populate a custom field on the presentation page product object.

Then use the custom text field to extend search results in the content library. When presentation page product values change, the flow updates the custom field so that search results return the correct presentations.

Before you create the flow, [create a custom text field](https://help.salesforce.com/s/articleView?id=platform.adding_fields.htm&language=en_US) on the presentation page product object. In this topic, we use the field name ProductName.

Now, create a record triggered flow. Unless specified, leave the default values selected for each element and field.

1. Create a record-triggered flow.
    1. From Setup, in the Quick Find box, search for and select **Flows**.
    2. Select **New Flow**, and then select **Record-Triggered Flow**.
    3. In the Configure Start panel, enter these values.
        
         
        | Section | Value |
        | --- | --- |
        | Select Object | Presentation Page Product |
        | Configure Trigger | A record is created or updated |
        | Optimize Flow | Fast Field Updates |
2. Create a formula resource.
    1. In the top menu, select **Toggle Toolbox**.
    2. Select **New Resource**.
    3. In the Resource Type field, select **Formula**.
    4. Enter an API name such as SearchValueFormula.
    5. In the Formula field, enter this formula.
        
        ```
        {!$Record.PresentationPage.Name} & " | " &
        {!$Record.ProductGuidance.Name} & " | " &
        {!$Record.ProductId} & " | " &
        {!ProductName}
        ```
    6. Save your changes.
3. Add a Get Records element to the flow.
    1. Select **Add element**.
    2. Search for and select **Get Records**.
    3. In the Get Records panel, enter or select these values.
        
         
        | Field | Value |
        | --- | --- |
        | Label | Get Product |
        | Data Source | Salesforce Object |
        | Object | Life Science Marketable Product |
    4. Filter the Life Science Marketable Product Records by selecting these values.
        
         
        | Filter Field | Value |
        | --- | --- |
        | Condition Requirements | All Conditions Are Met (AND) |
        | Field | Life Sci Marketable Product ID |
        | Operator | Equals |
        | Value | Triggering PresentationPageProduct > Product Product ID |
    5. Set how to store record data by selecting these values.
        
         
        | Field | Value |
        | --- | --- |
        | How to Store Record Data | Choose fields and assign variables (advanced) |
        | Where to Store Field Values | In separate variables |
    6. Select variables to store life science marketable product fields.
        
        <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <colgroup>
                  <col>
                  <col>
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d239480e507">Field</th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d239480e510">Value</th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d239480e507 ">Field</td>

                    <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d239480e510 ">Name</td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d239480e507 ">Variable</td>

                    <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d239480e510 ">
                      <p>Create a resource with these values:</p>
                      <ul>
                        <li>Resource Type: Variable</li>

                        <li>API Name: ProductName</li>

                        <li>Data Type: Text</li>

                        <li>Default Value: Get Product element </li>

                      </ul>
                    </td>

                  </tr>
                </tbody>
              </table>
4. Add an Update Records element to the flow.
    1. Select **Add element**.
    2. Search for and select **Update Records**.
    3. Enter a label, such as Update Search Field.
    4. Set the field values for the presentation page product record.
        
         
        | Field | Value |
        | --- | --- |
        | Field | Select the custom **ProductName** field that you created in Object Manager. |
        | Value | Select the **SearchValueFormula** resource that you created from the toolbox. |
5. Save and activate the flow.

After you create the flow to populate the custom field, open the Intelligent Content tile in the Admin Console. On the Presentation Settings page, in Presentation Page Product Search Field, select the custom ProductName field.

#### See Also

- [Configure Presentation Settings](https://help.salesforce.com/s/articleView?id=ind.lsc_intelligent_content_settings.htm&release=264.0.0&type=5 "Presentation settings help to manage how your field users can find, share, and work with presentations in the content library and the presentation player. Manage data tracking, feedback capture, search settings, sharing settings, and so on. For granular control, apply settings for the entire org, for certain profiles, or for specific users.")
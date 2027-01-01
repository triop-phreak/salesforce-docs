---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 256a5930f077722866c86d6f103b3fe765fa5764d1c2c35c04575e8aa29efde4
title: Get Related Salesforce Records from a Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_flow_build_data_get_related_records_with_get_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_data_get_related_records_with_get_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aaf38dcba7aa731d9a8dfd0c9d326d99f5430115d61a7b3c127d723cc048b176
description: Get parent records and their related child records in separate Get Records elements. Then process the child records in a loop, and use a Collection Filter Criteria resource to reach parent fields. This method works in all flow types.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Get Related Salesforce Records from a Flow

Get parent records and their related child records in separate Get Records elements. Then process the child records in a loop, and use a Collection Filter Criteria resource to reach parent fields. This method works in all flow types.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d186109e61">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="" id="automate_flow_build_data_get_related_records_with_get_records__d4234e752">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d186109e61 ">To open, edit, create, activate, or
              deactivate a flow using all flow types, elements, and features available in Flow
              Builder, including AI:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d186109e61 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

The steps in this topic use Account as the parent object and Contacts as the child object. The Account ID field on Contact is the lookup field that connects the two objects.

## Get Related Records Before Loop Elements

Get the parent records, collect their IDs, and then get the child records for those parents. Do these steps before you add a Loop element.

1. Add a Get Records element to your flow to get the parent records.
2. Edit the generated label and description if needed. Flow Builder generates them based on the element’s configuration, and the API name populates based on the label.
3. For Object, select the parent object. For example, select Account.
4. Set filter conditions to find the parent records.
5. For How Many Records to Store, select **All records** or **All records, up to a specified limit**.
6. Add a Transform element after the Get Records element to create a text collection of parent record IDs.
    1. Edit the generated label and description if needed. Flow Builder generates them based on the element’s configuration, and the API name populates based on the label.
    2. For Source Data, click ![Add Resource button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_transform_add_resource.png) and select the automatic output from the Get Records element that gets the parent records.
    3. For Target Data, click ![Add Resource button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_transform_add_resource.png), for Data Type, select **Text**, and then click **Create**.
    4. Select **Allow multiple values (collection)**.
    5. Map the field that connects the parent object to the child object to the collection in Target Data. For example, in Source Data, map Account ID to the collection in Target Data.
7. Add a second Get Records element to get the child records.
    1. Edit the generated label and description if needed. Flow Builder generates them based on the element’s configuration, and the API name populates based on the label.
    2. For Object, select the child object. For example, select Contact.
    3. For the filter condition, select the lookup field that connects the child object to the parent object. For example, select Account ID.
    4. For Operator, select **In**.
    5. For Value, select the text collection that the Transform element returns.
    6. Select the options for how many records to store and which fields to store.
8. Save your flow.

## Process Child Records in a Loop Element

Use one loop to process the child records. Use a Collection Filter Criteria resource to reach the fields of each child record’s parent record.

1. Add a Loop element to your flow after the Get Records element that gets the child records.
2. Edit the generated label and description if needed. Flow Builder generates them based on the element’s configuration, and the API name populates based on the label.
3. For Collection Variable, select the automatic output from the Get Records element that gets the child records.
4. Add a Collection Filter Criteria resource that returns the parent record of the current child record to your flow.
    1. In Toolbox on the Manager tab, click **New Resource**.
    2. For Resource Type, select **Collection Filter Criteria**.
    3. For API Name, enter a name for your resource. For example, when your parent object is Account, enter parentAccount.
    4. For Source, select the automatic output from the Get Records element that gets the parent records.
    5. For Returns With, select **Only the first record**.
    6. For the condition field, select the automatic output from the Get Records element that gets the parent records. Then select the field that connects the parent object to the child object. For example, select Account ID.
    7. For Operator, select **Equals**.
    8. For Value, select **Current Item from Loop**, and then select the lookup field. If you have more than one loop in your flow, select the option that contains the name of this loop.
5. Add elements to the loop to process the child records. For example, add a Send Email element to the For Each path of the loop.
    1. To reference a field on the child record, under Quick Resources, select the option that starts with **Current Item from Loop**. If you have more than one loop in your flow, select the option that contains the name of this loop. Then select the field.
        
        Flow Builder shows only the fields that you selected to store for the child object. If you don’t see the field that you want, edit the child record fields in the Get Records element.
    2. To reference a field on the related parent record, select the Collection Filter Criteria resource that you created. For example, select **parentAccount**. Then select the field.
        
        Flow Builder shows only the fields that you selected to store for the parent object. If you don’t see the field that you want, edit the parent record fields in the Get Records element.
6. Save your flow.
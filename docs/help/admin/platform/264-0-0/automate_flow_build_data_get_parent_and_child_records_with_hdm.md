---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 15df004117336cbeaa9f6bc322b34f9795a9c3ee18187864d46a2ff4634d5b47
title: Get Salesforce Records as Hierarchical Data from a Flow (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_flow_build_data_get_parent_and_child_records_with_hdm.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_data_get_parent_and_child_records_with_hdm.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cf6cfb7136f9eb89500519cd54a86eb2d40f2fe8265e35840cb3411d758a145a
description: Get records from an object and its related records as hierarchical data in a single Get Records element. Hierarchical Data Structure (Beta) in the Get Records element is available in autolaunched flows. Then use loops to process the automatic output.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Get Salesforce Records as Hierarchical Data from a Flow (Beta)

Get records from an object and its related records as hierarchical data in a single Get Records element. Hierarchical Data Structure (Beta) in the Get Records element is available in autolaunched flows. Then use loops to process the automatic output.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d327435e61">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="" id="automate_flow_build_data_get_parent_and_child_records_with_hdm__d5712e752">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d327435e61 ">To open, edit, create, activate, or
              deactivate a flow using all flow types, elements, and features available in Flow
              Builder, including AI:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d327435e61 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note This feature is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer’s sole discretion.

The steps in this topic use Account as the parent object and Contacts as the child object to illustrate the use of Hierarchical Data Structure (Beta). You get both in a single Get Records element.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_important.png)

Important

Don’t call an autolaunched flow that uses Hierarchical Data Structure (Beta) from a triggered flow. When a triggered flow runs for a batch of records, Salesforce creates one flow interview for each record. The query that gets the related records isn’t bulkified, so each interview runs its own query. The queries can quickly exceed governor limits.

## Get Hierarchical Data Structure (Beta) in a Get Records Element

Configure a Get Records element to get an object and its related records as hierarchical data.

You can use Hierarchical Data Structure (Beta) in the Get Records element only in autolaunched flows.

1. Add the Get Records element to your flow.
2. Edit the generated label and description if needed. Flow Builder generates them based on the element’s configuration, and the API name populates based on the label.
3. For Object, select an object.
4. Turn on **Hierarchical Data Structure (Beta)**.
5. Click **Edit**.
6. Configure what records to get for the selected object.
    1. Select fields on the object to include.
        
        ![The Edit Objects and Fields (Beta) window shows the Account object in the Object column and the Fields tab.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/automate_flow_select_related_records.png)
    2. Click the **Filter, Sort, Store** tab, and set filter conditions.
    3. Specify how many records to store. The default selection is Only the first record.
    4. (Optional) Define a sort order.
7. Configure the related records to get.
    1. From the parent object, click ![Add related object](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_add_related_record.png), then search for and select a related object.
        
        The data structure can have up to five levels, including the object that you selected on the Get Records panel.
        
        If the child object has more than one lookup field to the parent object, the list shows each lookup field as a separate object. Select the option that defines the relationship between the objects.
    2. Click **Select Object**.
        
        For example, add a child object like Contacts, linking it to the Account object.
        
        ![The Objects Related to Account field with the Contacts object selected.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/automate_flow_select_related_object.png)
    3. Select fields to include for the child objects.
    4. (Optional) Click the **Filter, Sort, Store** tab, and define filter conditions, sort order, and how many records to store.
        
        Even if you don’t configure any filters for a child object, you can only get records related to a returned parent record. For example, you get only the contacts for the accounts that the Get Records element returns.
        
        ![The Edit Objects and Fields (Beta) window shows the Contacts object in the Object column and the Fields tab.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/automate_flow_select_related_child_records.png)
    5. To see the selected objects and fields, click the **Preview** tab.
        
        When the flow runs, it gets the matching records.
        
        ![The Preview tab shows the data structures of the Account object and Contacts object.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/automate_flow_related_records_preview.png)
    6. Save your changes.
        
        ![The View Data Structure (Beta) section shows the defined data structure and the collapsed Filter, Sort, and Store Records section.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/automate_flow_get_related_records.png)
8. (Optional) To change the objects and fields that you configured, use the Edit Objects and Fields (Beta) window.
    1. In the View Data Structure (Beta) section, click **Edit**.
    2. In the Edit Objects and Fields (Beta) window, make your changes.
    3. Save your changes.
9. (Optional) To delete a related object, use the Edit Objects and Fields (Beta) window.
    1. In the View Data Structure (Beta) section, click **Edit**.
    2. In the Edit Objects and Fields (Beta) window, on the related object’s row, click the trash icon.
        
        If you delete a related object, the Get Records element keeps the object that you selected. For example, if you delete Contacts, the element still gets the Account object.
    3. Save your changes.
        
        If you delete all related objects, Flow Builder turns off Hierarchical Data Structure (Beta) when you return to the Get Records panel.
10. Save your flow.

## Process Child Records of a Single Parent Record in a Loop

Use one loop to process the child records of a parent record. Use this task when the Get Records element stores only the first record, which is the default.

1. Add a Loop element to your flow after the Get Records element that returns hierarchical data.
2. Edit the generated label and description if needed. Flow Builder generates them based on the element’s configuration, and the API name populates based on the label.
3. For Collection Variable, select the child records of the single parent record.
    1. Select the automatic output of the Get Records element.
        
        Flow Builder adds the API name of the Get Records element to the Collection Variable field.
        
        ![The Collection Variable menu lists the Contacts collection under Related Records for the single record variable returned by Get Account with Contacts.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/automate_flow_build_select_single_record_automatic_output_for_collection_variable.png)
    2. From Related Records, select the collection of child records.
        
        Flow Builder adds the API name of the collection to the Collection Variable field.
        
        ![With the Contacts collection of Get Account with Contacts selected, the Collection Variable menu shows only the Entire Resource option.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/automate_flow_build_select_single_parent_record_child_collection.png)
    3. Select **Entire Resource**.
4. Add elements to the loop to process the collection of child records. For example, add a Send Email element to the For Each path of the loop.
    1. To reference a field on the parent record, select the automatic output from the Get Records element that returns a single parent record with a collection of related child records. Then select the field.
        
        Flow Builder shows only the fields that you selected to store for the parent object. If you don’t see the field you want, edit the parent record fields in the Get Records element.
    2. To reference a field on the child record, under Quick Resources, select the option that starts with **Current Item from Loop**. If you have more than one loop in your flow, select the option that contains the name of this loop.
        
        Flow Builder shows only the fields that you selected to store for the child object. If you don’t see the field you want, edit the child record fields in the Get Records element.
    3. Select the field to reference.
5. Save your flow.

## Process Child Records of Each Parent Record in a Nested Loop

Use two loops, one nested in the other, to process the child records of a parent record. Use this task when the Get Records element stores records up to a specified limit or all records.

1. Add a Loop element to your flow after the Get Records element that returns hierarchical data.
2. Edit the generated label and description if needed. Flow Builder generates them based on the element’s configuration, and the API name populates based on the label.
3. For Collection Variable, select the automatic output from the Get Records element that returns hierarchical data.
4. (Optional) Add elements to the loop to process the collection of parent records.
5. To reference a field on the parent record, select **Current Item from Loop**. If you have more than one loop in your flow, select the option that contains the name of the loop that processes the Get Records parent records. Then select the field.
    
    Flow Builder shows only the fields that you selected to store for the parent object. If you don’t see the field you want, edit the parent record fields in the Get Records element.
6. On the For Each path of the Loop element, add a Loop element.
7. Edit the generated label and description if needed. Flow Builder generates them based on the element’s configuration, and the API name populates based on the label.
8. For Collection Variable, select the child records of the current parent record.
    1. Click in the Collection Variable field.
        
        Flow Builder lists the resources that you can select.
        
        ![Options for Collection Variable include options under Quick Resources, Loop, and Get Records.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/automate_flow_build_loop_collection_variable_list.png)
    2. Under Quick Resources, select **Current Item from Loop**. If you have more than one loop in your flow, select the option that contains the name of the loop that processes the Get Records parent records.
        
        Flow Builder lists the resources that you can select.
        
        ![With the Current Item from Loop selected, options for Collection Variable include the Contacts collection under Related Records.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/automate_flow_build_collection_variable_current_item_quick_resource_selected.png)
    3. From Related Records, select the collection of child records.
        
        Flow Builder adds the API name of the collection to the Collection Variable field.
        
        ![With the Contacts collection of the parent record’s loop selected, the Collection Variable menu shows only the Entire Resource option.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/automate_flow_build_select_child_collection_for_current_parent_item.png)
    4. Select **Entire Resource**.
9. Add elements to the nested loop to process the collection of child records. For example, add a Send Email element to the For Each path of the nested loop.
    1. To reference a parent record field, under Quick Resources, select **Current Item from Loop** for the loop that processes the parent records. Then select the field.
        
        Flow Builder shows only the fields that you selected to store for the parent object. If you don’t see the field you want, edit the parent record fields in the Get Records element.
    2. To reference a child record field, under Quick Resources, select **Current Item from Loop** for the nested loop that processes the child records. Then select the field.
        
        Flow Builder shows only the fields that you selected to store for the child object. If you don’t see the field you want, edit the child record fields in the Get Records element.
10. Save your flow.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b7893d0ced2103f3384a5e7b2d38792bb7969df4451cb168fcc9cb30ca5c94bd
title: Add, Edit, and Delete Records with Edit Block Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_addeditand_delete_records_with_edit_block_actions_14582.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_addeditand_delete_records_with_edit_block_actions_14582.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e7c7da622e49fd587a9a334c68f8589518684cca7a75860ec96fb8984734c711
description: Enable users to add, edit, and delete records by using Edit Block's default remote actions. To add custom functionality, configure additional actions.
products:
  - Omnistudio
release: "264"
---
# Add, Edit, and Delete Records with Edit Block Actions

Enable users to add, edit, and delete records by using Edit Block's default remote actions. To add custom functionality, configure additional actions.

Edit Block supports these actions:

- HTTP Action
- Integration Procedure Action
- Remote Action

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_note.png)

Note

Word wrap isn't supported in an Edit Block.

- **[Create, Edit, and Delete Records with Default Actions and sObject Mapping](https://help.salesforce.com/s/articleView?id=xcloud.os_addeditand_delete_records_with_edit_block_actions_14582.htm&release=264.0.0&type=5)**  
    Add sObject Mapping functionality by adding Remote Actions to the Edit Block for each option you want to make available to the User. These Remote actions will access Apex classes built for the Edit Block and the sObject Mapping tool. The Default Actions use the sObject mapping property to determine how the entries map to an sObject.
- **[Add Custom Actions to an Omniscript Edit Block](https://help.salesforce.com/s/articleView?id=xcloud.os_addeditand_delete_records_with_edit_block_actions_14582.htm&release=264.0.0&type=5)**  
    Add custom actions to include additional functionality in your Edit Block.
- **[Add Global Actions to an Omniscript Edit Block](https://help.salesforce.com/s/articleView?id=xcloud.os_addeditand_delete_records_with_edit_block_actions_14582.htm&release=264.0.0&type=5)**  
    Run actions on the entire JSON for the Edit Block by adding global actions. Global actions display outside of the Edit Block entries.

## Create, Edit, and Delete Records with Default Actions and sObject Mapping

Add sObject Mapping functionality by adding Remote Actions to the Edit Block for each option you want to make available to the User. These Remote actions will access Apex classes built for the Edit Block and the sObject Mapping tool. The Default Actions use the sObject mapping property to determine how the entries map to an sObject.

1. To allow a user to create entries, edit entries, or delete entries:
    
    1. Add a **Remote Action** to the Edit Block.
    
    1. Configure the Edit Block using the Element naming convention, Class, and Method for each of these table entries:
        
        <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                    <colgroup>
                      <col>
                      <col>
                      <col>
                    </colgroup>
                    <thead class="slds-text-title_caps ">
                      <tr class="">
                        <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d92283e155">
                          <p style="margin-bottom:0;">Element Name</p>
                        </th>
                        <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d92283e161">
                          <p style="margin-bottom:0;">Class</p>
                        </th>
                        <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d92283e167">
                          <p style="margin-bottom:0;">Method</p>
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr class="">
                        <td data-label="Element Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92283e155 ">
                          <p style="margin-bottom:0;">(Edit Block Element Name)-New</p>
                        </td>

                        <td data-label="Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d92283e161 ">
                          <p style="margin-bottom:0;">DefaultOmniScriptEditBlock</p>
                        </td>

                        <td data-label="Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d92283e167 ">
                          <p style="margin-bottom:0;">new</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Element Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92283e155 ">
                          <p style="margin-bottom:0;">(Edit Block Element Name)-Edit</p>
                        </td>

                        <td data-label="Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d92283e161 ">
                          <p style="margin-bottom:0;">DefaultOmniScriptEditBlock</p>
                        </td>

                        <td data-label="Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d92283e167 ">
                          <p style="margin-bottom:0;">edit</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Element Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92283e155 ">
                          <p style="margin-bottom:0;">(Edit Block Element Name)-Delete</p>
                        </td>

                        <td data-label="Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d92283e161 ">
                          <p style="margin-bottom:0;">DefaultOmniScriptEditBlock</p>
                        </td>

                        <td data-label="Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d92283e167 ">
                          <p style="margin-bottom:0;">delete</p>
                        </td>

                      </tr>
                    </tbody>
                  </table>
2. Map the Edit Block entries to Salesforce objects by using the SOBJECT MAPPING property. Fields hidden from the user, such as an Id, remain available for mapping. To add mapping entries to the Edit Block:
    1. Click **SObject Mapping** to expand the section.
    2. Click **Select Object** and select a Salesforce object.
    3. Add an SObject Field Mapping.
    4. In the Edit Block Element field, select the name of an element that is in the Edit Block.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_note.png)
        
        Note
        
        By default, new entries are added, and existing entries are updated. To create a record instead of updating an existing one, select **Duplicate Key**.
    5. In the sObject field, select an sObject field. The element will map to this field.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_note.png)
        
        Note
        
        You must add a Text element to store the ID of the record in the Edit Block. The element containing the `record Id` must map to the sObject's ID field in the SObject Mapping section. To hide the element from displaying in the UI, see [Using the Hide Property on Omniscript Components](https://help.salesforce.com/s/articleView?id=xcloud.os_hide_omniscript_elements_19515.htm&release=264.0.0&type=5 "Hide elements and child elements using the Hide property available on Omniscript Input Components, Blocks, Steps, Groups, Formulas, and Aggregate elements.").

## Add Custom Actions to an Omniscript Edit Block

Add custom actions to include additional functionality in your Edit Block.

To add a custom action:

1. Add an action element into the Edit Block.
2. Name the element. Actions in the Edit Block will appear in the dropdown beneath the default actions by default.
3. To have an action replace the default New, Edit, or Delete actions, name the Action element, and append the action type.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <colgroup>
                  <col>
                  <col>
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d92283e383">
                      <p style="margin-bottom:0;">Replace Action</p>
                    </th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d92283e389">
                      <p style="margin-bottom:0;">Example Element Name</p>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Replace Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d92283e383 ">
                      <p style="margin-bottom:0;">New</p>
                    </td>

                    <td data-label="Example Element Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92283e389 ">
                      <p style="margin-bottom:0;">AddUserNew</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Replace Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d92283e383 ">
                      <p style="margin-bottom:0;">Edit</p>
                    </td>

                    <td data-label="Example Element Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92283e389 ">
                      <p style="margin-bottom:0;">ChangeAddressEdit</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Replace Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d92283e383 ">
                      <p style="margin-bottom:0;">Delete</p>
                    </td>

                    <td data-label="Example Element Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92283e389 ">
                      <p style="margin-bottom:0;">RemoveAccountDelete</p>
                    </td>

                  </tr>
                </tbody>
              </table>
4. Add a **Label** to the Action.
5. Configure the Action.

## Add Global Actions to an Omniscript Edit Block

Run actions on the entire JSON for the Edit Block by adding global actions. Global actions display outside of the Edit Block entries.

1. Add an action element into the Edit Block.
2. Name the element and append Global to the element name.
3. Add a label to the action.
4. Configure the action.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f8893963cdab3a19dc08fb794d13ceabb63f98b697fcfbbc3a0046cd425f60fb
title: Clone Records with a Create Records Element
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_build_data_clone.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_build_data_clone.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b7e54cdbc52530699f072e7591aff996b390286807bf8c0f129e4f8df69554ee
description: Use a parent flow and a child flow to clone a record and all of its values.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Clone Records with a Create Records Element

Use a parent flow and a child flow to clone a record and all of its values.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d302087e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="" id="flow_build_data_clone__d5417e752">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d302087e62 ">To open, edit, create, activate, or
              deactivate a flow using all flow types, elements, and features available in Flow
              Builder, including AI:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d302087e62 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note You don't need to be an admin to have the Manage Flow permission. Ask your admin to add it to your profile or permission set.

Use a parent flow and a child flow to clone a record with all its field values. This two-flow approach is necessary because the Get Records element stores only fields that are referenced elsewhere in the flow, even when you select the option to automatically store all fields. First create a child flow that creates a copy of a record variable that it receives as input. Then, in the parent flow, use a Subflow element to call the child flow and pass the record to clone. This method creates a copy of the record that includes all fields from the original that the running user can access.

The cloned record doesn’t include fields that the running user doesn’t have edit access to. So before you begin, review [Read-Only Field Restrictions for Flow Record Processing](https://help.salesforce.com/s/articleView?id=platform.flow_considerations_readonlyfields.htm&release=264.0.0&type=5 "Fields the running user can't edit are inaccessible to the flow during record creation and updates. This happens when the user lacks field-level permissions or when the field is a system field.")

- **[Create a Child Flow to Clone a Record](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_data_clone_in_child_flow.htm&release=264.0.0&type=5)**  
    Build a reusable autolaunched flow that accepts a record as input and creates a clone with all field values the running user can edit. A parent flow calls this child flow using a Subflow element and receives the cloned record as output. Complete this task before building the parent flow.
- **[Create a Parent Flow to Clone a Record Using a Child Flow](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_data_clone_parent_flow.htm&release=264.0.0&type=5)**  
    After you create and activate the child flow that clones a record, build the parent flow that gets the source record and passes it to the child flow using a Subflow element. The Subflow element's output gives you access to the cloned record for use later in the parent flow.

#### See Also

- [Create Records Element](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_data_create.htm&release=264.0.0&type=5 "Create or update multiple Salesforce or Marketing Object records by using a record collection variable. Create or update exactly one Salesforce or Marketing Object record by using a record variable or other values from the flow.")
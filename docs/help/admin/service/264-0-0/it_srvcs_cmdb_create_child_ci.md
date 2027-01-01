---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 59ce4412a026d20bad06bb2d5a756cdb97399138fa5558b195ad54edccfd13e9
title: Create a Child Configuration Item Type
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_cmdb_create_child_ci.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_cmdb_create_child_ci.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c3ffe89e29ac00ea5d9be5151cd8139a08c7424af7e360c069e471a227066eb0
description: Create a child configuration item (CI) type in Configuration Management Database (CMDB) to manage a more specific category of assets in a parent CI type. A child CI type organizes related assets into a structured hierarchy. It applies shared attributes and rules to similar infrastructure components.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Create a Child Configuration Item Type

Create a child configuration item (CI) type in Configuration Management Database (CMDB) to manage a more specific category of assets in a parent CI type. A child CI type organizes related assets into a structured hierarchy. It applies shared attributes and rules to similar infrastructure components.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service that have CMDB and Service Graph enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d27663e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d27663e72 ">To create child configuration item types:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d27663e72 ">IT Service Configuration Item Type Manager</td>

          </tr>
        </tbody>
      </table>

Use child CI types when you need to define subcategories within a broader asset group. For example, in a parent CI type like Workstation, you can create a child CI type called virtual workstation to track cloud-based desktops separately. This approach improves data clarity and helps teams apply consistent standards to similar assets.

1. From the App Launcher, find and select **CMDB and Service Graph**.
2. In the navigation panel, select **Administration**, and then select **CMDB**.
3. Click **CI Type Manager**.
4. In the Configuration Item Type Manager list, click the parent CI type.
5. In the record page, click **New Child Item Type**, and then complete the details:
    
    | Field | Description |
    | --- | --- |
    | Name | Name for the new child CI type. For example virtual workstation. |
    | Description | Description of the asset category that this child CI type represents. |
    | Mark as Component | Classification that identifies CIs of this type as parts of larger systems or services. For example, hard drive can be a component of a database server. |
6. Click **Save**.

The new child CI type appears in the Configuration Item Type Hierarchy section of the parent CI type's record page.
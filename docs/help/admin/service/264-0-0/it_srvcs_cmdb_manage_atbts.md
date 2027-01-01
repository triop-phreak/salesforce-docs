---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 39b45d29aef8c881d9719e546e5ba29c3930a49603e33a2146554d1206a11a31
title: Add Attributes to a Configuration Item Type
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_cmdb_manage_atbts.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_cmdb_manage_atbts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f7974427693dd0e18f2b9948f6a06b206f7313200c3ee09a58ae510d436a2a0d
description: Use the Attributes tab in a configuration item (CI) type to define the fields that appear on CI records of that type. Organize metadata into clear, collapsible sections to improve usability and make configuration data easier to read. Attributes helps your team focus on the most relevant information when managing CIs.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Add Attributes to a Configuration Item Type

Use the Attributes tab in a configuration item (CI) type to define the fields that appear on CI records of that type. Organize metadata into clear, collapsible sections to improve usability and make configuration data easier to read. Attributes helps your team focus on the most relevant information when managing CIs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service that have CMDB and Service Graph enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d26346e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26346e72 ">Add attributes to configuration item types:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26346e72 ">IT Service Configuration Item Type Manager</td>

          </tr>
        </tbody>
      </table>

You can manage attributes for a configuration item type in the Attributes tab of a CI record page. Defined attributes are directly assigned to the selected CI type. For example, a database server CI type may include attributes like instance name, port number, and version as defined attributes.

You can also view inherited attributes, which are passed down from a parent CI type. For example, a virtual workstation CI type can inherit attributes such as operating system version and memory size from the parent workstation CI type.

1. From the App Launcher, find and select **CMDB and Service Graph**.
2. In the navigation panel, select **Administration**, and then select **CMDB**.
3. Click **CI Type Manager**.
4. Select the configuration item type to update.
5. In the record page, go to the **Attributes** tab.
6. On Defined Attributes, click **Manage Attributes**.
7. Move the required attributes from the Available list to the Selected list.
8. Click **Save**.

The selected attributes are applied to the configuration item type. They appear as editable fields in the CI record, grouped in the relevant attribute set.
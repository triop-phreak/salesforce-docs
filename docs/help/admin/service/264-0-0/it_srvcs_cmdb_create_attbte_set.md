---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 50f4eba9f1759f96de45a615b9ecc8a2c8b5adc27b01b0f011d195b10d1a0075
title: Create a Configuration Item Attribute Set
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_cmdb_create_attbte_set.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_cmdb_create_attbte_set.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a77209ef5be4477ec53cbeb96fb49d131d76dbfd8beae3b4b28c27fb56105773
description: Use attribute sets to organize metadata into logical sections for faster navigation and improved readability. Logical sections include system details, installed software, license information, and other related groups. Attribute sets group related configuration item (CI) attributes together so they appear as collapsible sections on the CI record.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Create a Configuration Item Attribute Set

Use attribute sets to organize metadata into logical sections for faster navigation and improved readability. Logical sections include system details, installed software, license information, and other related groups. Attribute sets group related configuration item (CI) attributes together so they appear as collapsible sections on the CI record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service that have CMDB and Service Graph enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d25138e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d25138e72 ">To create configuration item attribute sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d25138e72 ">IT Service Configuration Item Type Manager</td>

          </tr>
        </tbody>
      </table>

Organizing attributes into clear sections helps users locate and understand critical details during asset investigation. For example, create an attribute set called hardware and network to hold fields like CPU count, server state, and network adapter.

1. From the App Launcher, find and select **CMDB and Service Graph**.
2. In the navigation panel, select **Administration**, and then select **CMDB**.
3. Click **CI Attributes Manager**.
4. Click **New CI Attribute Set**.
5. In the **Name** field, enter the name of the attribute set.
    
    The name appears as the section header on CI records. For example, instance details, software details, or device details.
6. Save the changes.

The attribute set is added to the CI Attributes Manager list.
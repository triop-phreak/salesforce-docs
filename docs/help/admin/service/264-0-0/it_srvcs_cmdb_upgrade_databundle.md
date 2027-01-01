---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7d69caaa3906cccd772701c2c25ec8af2c3f75c229dfcd2be1e234f2b6633063
title: Upgrade CMDB Data Bundles
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_cmdb_upgrade_databundle.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_cmdb_upgrade_databundle.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 90ddd44c4e96f411222e3ee326ce8bc024ec6b6eb4ad998d9509a12c47b85b62
description: Review and upgrade CMDB data bundle versions to keep your data model current. Use data bundle upgrades to maintain the latest CMDB setup data after major releases.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Upgrade CMDB Data Bundles

Review and upgrade CMDB data bundle versions to keep your data model current. Use data bundle upgrades to maintain the latest CMDB setup data after major releases.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service that have CMDB and Service Graph enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d102913e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d102913e69 ">To manage CMDB data bundles:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d102913e69 ">IT Service Configuration Item Type Manager</td>

          </tr>
        </tbody>
      </table>

CMDB data bundle provide updated data models such as configuration item types, attributes, and relationship definitions. Review available bundle versions periodically and upgrade your installed bundle when newer versions are available.

1. From the App Launcher, find and select **CMDB and Service Graph**.
2. In the navigation panel, select **CMDB** under **Administration**, and then select **CMDB Data Bundles**.
3. Select the installed data bundle and review the available bundle version information.
4. Select the required bundle version and review the bundle description and release notes.
5. Click **Install**.
    
    The installation is now in progress.
6. Click **Bundle History** to track and review the installation progress.
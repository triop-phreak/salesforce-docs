---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4c129f168f4d4546ee1772a5c53fc4459ae4701da38318c6797be256bddb3a59
title: Map Asset and Configuration Item Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_asset_mgmt_map_ci_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_asset_mgmt_map_ci_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c3b6c1f95ea921ae22c535bd733042daae57fae096989895fdfcdd4443b10843
description: Keep your IT Hardware Asset Management and Configuration Management Database (CMDB) records aligned with event-driven, bidirectional synchronization. Map corresponding fields, establish a source of truth, and configure field value translations to resolve data conflicts between systems.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Map Asset and Configuration Item Fields

Keep your IT Hardware Asset Management and Configuration Management Database (CMDB) records aligned with event-driven, bidirectional synchronization. Map corresponding fields, establish a source of truth, and configure field value translations to resolve data conflicts between systems.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d16583e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16583e74 ">To map Asset and CI fields:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16583e74 ">Modify All Data OR CMDB Administrator</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **CMDB and Service Graph**.
2. In the navigation menu, scroll to **Administration** and expand **CMDB**.
3. Select **CI and Asset Sync Settings**.
4. Select **Field Synchronization** tab.
5. Select **Add Field Mapping**.
6. Select an **Asset Field**.
7. Select a **CI Field**.
8. Select a **Source of Truth**.
    
    The source of truth determines which system is authoritative and overwrites values when discrepancies occur.
9. Map specific **Source Field Values** to **Target Field Values**.
    
    For example:
    
    - Map a CI value of **Ordered** to an Asset value of **On Order**.
    - Map multiple CI values (**In Build**, **In Test**, and **Integration**) to a single Asset value like **Pending Install**.
10. Save your changes.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 35826af6265e93634b7313fabf370716332eec3d759613501f7ccee6a306106d
title: Configure Picklist Values for Service Information Request Detail Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_utilization_mgmt_dtr_configure_picklist_values_service_info_req_detail.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_utilization_mgmt_dtr_configure_picklist_values_service_info_req_detail.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d513635d7a2b50665fff17319390d4fb4fc4b08d011af921b879480980745ded
description: Configure the picklist values for the Detail Type and Detail Type Code fields in the Service Information Request Detail object. The Detail Type field captures the type of detail that you add to the service information request such as an issue while processing a DTR request. The Detail Type Code captures the code of the added detail.
products:
  - Health
release: "264"
---
# Configure Picklist Values for Service Information Request Detail Fields

Configure the picklist values for the Detail Type and Detail Type Code fields in the Service Information Request Detail object. The Detail Type field captures the type of detail that you add to the service information request such as an issue while processing a DTR request. The Detail Type Code captures the code of the added detail.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d247925e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d247925e68 ">To use Documentation Templates and Rules:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d247925e68 ">Health Cloud Utilization Management permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d247925e68 ">To access Service Information Request Detail:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d247925e68 ">Hls Clinical Decision Support permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d247925e68 ">To create or change custom fields:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d247925e68 ">Customize Application </td>

          </tr>
        </tbody>
      </table>

1. From Setup, go to Object Manager.
2. Find and select **Service Information Request Detail**, then click **Fields & Relationships**.
3. Click **Detail Type**.
4. In the Detail Type Picklist Values related list, click **New**.
5. Add Issue, Order Detail, and Assertion Identifier as picklist values.
6. Save your work.
7. Click **Back to Service Information Request Fields**.
8. Click **Detail Type Code**.
9. In the Detail Type Code Picklist Values related list, click **New**.
10. Add Issue as a picklist value.
11. Save your work.
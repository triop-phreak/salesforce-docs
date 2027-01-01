---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6fd1284fe0b98852bcf111812d4824ed7ee114c3d0bee008c068b706f6563437
title: Configure Picklist Value for Service Information Request Operation Outcome Field
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_utilization_mgmt_picklist_value_service_info_req_operation_outcome.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_utilization_mgmt_picklist_value_service_info_req_operation_outcome.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 05136b9cf8378348026a63bcb38d7aef6e0bd0a84221819a3186eea49f23a8e8
description: Configure the picklist value for the Outcome Type field in the Service Information Request Operation Outcome object. The outcome type indicates the type of outcome of a service information request operation, such as when a questionnaire package operation for a DTR request fails.
products:
  - Health
release: "264"
---
# Configure Picklist Value for Service Information Request Operation Outcome Field

Configure the picklist value for the Outcome Type field in the Service Information Request Operation Outcome object. The outcome type indicates the type of outcome of a service information request operation, such as when a questionnaire package operation for a DTR request fails.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d65054e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d65054e68 ">To use Documentation Templates and Rules:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d65054e68 ">Health Cloud Utilization Management permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d65054e68 ">To access Service Information Request Operation Outcome:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d65054e68 ">Hls Clinical Decision Support permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d65054e68 ">To create or change custom fields:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d65054e68 ">Customize Application </td>

          </tr>
        </tbody>
      </table>

1. From Setup, go to Object Manager.
2. Find and select **Service Information Request Operation Outcome**, then click **Fields & Relationships**.
3. Click **Outcome Type**.
4. In the Outcome Type Picklist Values related list, click **New**.
5. Add MSG\_LOCAL\_FAIL as a picklist value.
6. Save your work.
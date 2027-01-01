---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 23333f97577d63051e3203131355b7939eccb340d348a5d55f4364df3b46b8a0
title: Configure Picklist Value for Service Information Request Operation Field
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_utilization_mgmt_dtr_picklist_value_service_info_req_operation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_utilization_mgmt_dtr_picklist_value_service_info_req_operation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6795b5f2ed3a4e25dd5db4c235dc1138f71e468ad550c0214c14bfbc734c747a
description: Configure the picklist value for the Operation Type field in the Service Information Request Operation object. The operation type indicates the type of system operation performed for a service information request, such as a questionnaire package operation for a DTR request.
products:
  - Health
release: "264"
---
# Configure Picklist Value for Service Information Request Operation Field

Configure the picklist value for the Operation Type field in the Service Information Request Operation object. The operation type indicates the type of system operation performed for a service information request, such as a questionnaire package operation for a DTR request.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d34418e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d34418e68 ">To use Documentation Templates and Rules:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34418e68 ">Health Cloud Utilization Management permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d34418e68 ">To access Service Information Request Operation:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34418e68 ">Hls Clinical Decision Support permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d34418e68 ">To create or change custom fields:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34418e68 ">Customize Application </td>

          </tr>
        </tbody>
      </table>

1. From Setup, go to Object Manager.
2. Find and select **Service Information Request Operation**, then click **Fields & Relationships**.
3. Click **Operation Type**.
4. In the Operation Type Picklist Values related list, click **New**.
5. Add qpackage as a picklist value, following FHIR standards.
6. Save your work.
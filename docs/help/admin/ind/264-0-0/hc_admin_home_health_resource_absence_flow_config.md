---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 83a65807b43f2fb4ee6ee4c864d03e9bff3b1bde98efa57ff9d2cc8163f5be50
title: Clone and Activate the Resource Absence Flow for Home Health
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_home_health_resource_absence_flow_config.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_resource_absence_flow_config.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: af58b65463256d38e995f27de27bed0b2331456cf3aeae0e516a213ac3bcdcae
description: To finish setting up resource absence handling, you must clone the Update Visits for Resource Absence flow, configure its invocable action, and activate the flow.
products:
  - Health
release: "264"
---
# Clone and Activate the Resource Absence Flow for Home Health

To finish setting up resource absence handling, you must clone the Update Visits for Resource Absence flow, configure its invocable action, and activate the flow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud and the Home Health Add-on license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d158675e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d158675e63 ">To clone and activate flows</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d158675e63 ">Health Cloud admin permission set</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Flows, and select **Flows**.
2. Find and select the **Update Visits for Resource Absence** flow.
3. Select the **Handle Resource Absence** action element and click **Edit Element**.
4. Include the Updated Status field, and then enter the status value that you want to update the affected visits with.
5. Click **Save As New Flow**.
6. Enter a label, API name, and description for the clone and click **Save**.
7. Activate your flow.
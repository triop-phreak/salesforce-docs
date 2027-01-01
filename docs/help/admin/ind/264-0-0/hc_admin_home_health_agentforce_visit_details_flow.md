---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0b2b8a3927c97a003c21c020c8dc67a4ce4e97d76ca26c38b6c1f23e1cbc03da
title: Clone and Activate the Get Home Healthcare Visit Details Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_home_health_agentforce_visit_details_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_agentforce_visit_details_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2389b9b56939666444fcd646c71957c6ab92333b05c6fcecc53bfdb1a2e159c4
description: Streamline the preparation and follow-up of home healthcare visits by setting up the Get Home Healthcare Visit Details flow. The flow retrieves home healthcare visit details used to generate the pre-visit and post-visit summaries for care resources. Improve care coordination and visit readiness by cloning the latest version of the flow and activating it.
products:
  - Health
release: "264"
---
# Clone and Activate the Get Home Healthcare Visit Details Flow

Streamline the preparation and follow-up of home healthcare visits by setting up the Get Home Healthcare Visit Details flow. The flow retrieves home healthcare visit details used to generate the pre-visit and post-visit summaries for care resources. Improve care coordination and visit readiness by cloning the latest version of the flow and activating it.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud, Home Health, and Agentforce for Health Cloud add-on licenses. Requires each user to have the Agentforce for Health Cloud add-on to access the agent action.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d189225e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d189225e66 ">To clone and activate flows:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d189225e66 ">Health Cloud Foundation permission set</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Flows, and select **Flows**.
2. Find and select the Get Home Healthcare Visit Details flow.
3. Click **Save As**.
4. Enter a label, API name, and description for the cloned version, and then save your changes.
5. Review the flow's elements and attributes. Update the elements only if you need to customize the flow further.
6. Save your changes and activate your flow.

The flow is now ready to get details of the home healthcare visit for generating the pre-visit and post-visit summary for care resources.
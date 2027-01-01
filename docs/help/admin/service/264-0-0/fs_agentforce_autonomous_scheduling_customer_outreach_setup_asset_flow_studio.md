---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 11abdcd26f5f35bde0d44889a52936869beab39b26caf839df97591122421884
title: Create the Asset Maintenance Flow for Customer Outreach in the New Agentforce Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_agentforce_autonomous_scheduling_customer_outreach_setup_asset_flow_studio.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_agentforce_autonomous_scheduling_customer_outreach_setup_asset_flow_studio.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 201191212d6924371331590c191db6fcb7170a758fdc5bb53e885b5d79118e9b
description: Create an asset maintenance flow that triggers the notification flow you created.
products:
  - Field Service
release: "264"
---
# Create the Asset Maintenance Flow for Customer Outreach in the New Agentforce Builder

Create an asset maintenance flow that triggers the notification flow you created.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Field Service and Foundations. Also available with <strong>Einstein 1 Field Service</strong> Edition or <strong>Agentforce 1 Field Service</strong> Edition.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d171169e87">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d171169e87 ">To open, edit, or create a flow in Flow Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d171169e87 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note This task isn’t completed in the Salesforce Go setup and can be done manually.

The Field Service: Schedule Asset Maintenance Appointment flow is a Schedule-Triggered flow. Before you begin, review the [Schedule-Triggered Flow Considerations](https://help.salesforce.com/s/articleView?id=platform.flow_considerations_trigger_schedule.htm&type=5&language=en_US).

1. In Setup, find and select **Flows**.
2. Open the **Field Service: Schedule Asset Maintenance Appointment** flow.
3. Click **Save As New Flow**.
4. Enter a label. The API name is populated for you.
5. Connect the notification flow.
    1. At the end of the flow, under the No path of the Do Engagement Topics Exist? Decision element, add a Subflow element.
    2. Select the notification flow that you created.
    3. Select to include the input values.
    4. For operationType, enter AssetMaintenance.
    5. For serviceAppointmentId, enter {!$Record.Id}.
6. Save and activate the flow.
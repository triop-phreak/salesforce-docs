---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: efd2cc6ea1f932b7cf574f9cf5da4891084950b6a97133e56938897e4897cb21
title: Embed Salesforce Scheduler Flows into Other Flows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_embed_flows_into_flows.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_embed_flows_into_flows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ceb2efb24134c5dd51d94a05be6a5fc58c75e9d9ced0d8f1950982c0564be16b
description: You can call a Salesforce Scheduler flow from within another flow that is of the Salesforce Scheduler flow type. For example, you can create and add a Salesforce Scheduler flow to the account page that asks users whether they want to create or modify an appointment. And then it launches the related flow.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Embed Salesforce Scheduler Flows into Other Flows

You can call a Salesforce Scheduler flow from within another flow that is of the Salesforce Scheduler flow type. For example, you can create and add a Salesforce Scheduler flow to the account page that asks users whether they want to create or modify an appointment. And then it launches the related flow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d19754e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19754e66 ">To open, edit, or create a flow in Flow Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19754e66 ">Manage Flow</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19754e66 ">To run a flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19754e66 ">Run Flows</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Flows, select **Flows**, and then click **New Flow**.
2. Select **Use a Template**, and click **Next**.
3. Select the **Salesforce Scheduler Flow** template, and click **Next**.
4. In Flow Builder, design your flow according to your requirements.
5. Drag the Subflow element onto the canvas.
6. In the Referenced Flow field, search for and select a Salesforce Scheduler service appointment flow, and click **Done**.
7. Connect the subflow to an appropriate node in your flow.
8. Save your changes, and then activate the flow.
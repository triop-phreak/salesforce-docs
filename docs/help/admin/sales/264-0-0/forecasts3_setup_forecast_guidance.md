---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9b0e6dbd121c868683cc89d43b975e9f0270365583f5dc99330b7db7e9e8156d
title: Set Up Forecast Guidance Agent Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/forecasts3_setup_forecast_guidance.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.forecasts3_setup_forecast_guidance.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8598b03a1a28f28aa3b5659ddce18299ac0a6c8da83410018beb4ce0e1bd40ae
description: Use generative AI to give sales managers clear insight into how their sales reps are performing. When users ask an agent how a specific sales rep is doing, the Get Forecast Guidance action calculates how that rep is tracking to meet their quota and identifies any risky deals.
products:
  - Sales Cloud
release: "264"
---
# Set Up Forecast Guidance Agent Action

Use generative AI to give sales managers clear insight into how their sales reps are performing. When users ask an agent how a specific sales rep is doing, the Get Forecast Guidance action calculates how that rep is tracking to meet their quota and identifies any risky deals.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Einstein for Sales add-on</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d16923e67">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16923e67 ">To set up Get Forecast Guidance:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16923e67 ">
              <p>Manage Agentforce Default Agent</p>
              <p> OR </p>
              <p>Customize Application </p>
              <p>OR </p>
              <p style="margin-bottom:0;">Modify Metadata</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_pipe_visibility-264-0-0-production-enus/76b491a7-c350-4faf-85d7-6caf4bb5c527/images/icon_note.png)

Note Users must have Salesforce Forecasting set up to use the Get Forecast Guidance action. See [Set Up Salesforce Forecasting](https://help.salesforce.com/s/articleView?id=sales.forecasts3_implement_intro.htm&type=5&language=en_US).

If you were previously using the Forecast Guidance User permission, remove it from any custom permission sets.

1. [Set Up Agents](https://help.salesforce.com/s/articleView?id=ai.copilot_setup.htm&type=5&language=en_US).
2. Add the Forecast Sales Revenue topic, which includes the Get Forecast Guidance action, to your agent. See [Add a Topic to Your Agent](https://help.salesforce.com/s/articleView?id=ai.copilot_topics_add.htm&type=5&language=en_US).
3. From Setup, enter Permission Sets in the Quick Find box, and then select **Permission Sets**.
4. Click **Assign Permission Sets**.
5. Select the **Run Flows** user permission set.
6. Click **Manage Assignments** and then **Add Assignments**. Assign the permission set to users and click **Assign**.

#### See Also

- [Set Up Agents](https://help.salesforce.com/s/articleView?id=ai.copilot_setup.htm&type=5&language=en_US)
- [Agent Action: Get Forecast Guidance](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_get_forecast_guidance.htm&type=5&language=en_US)
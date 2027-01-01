---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 59c100c5a110a8411c516da5d57614e33adcbe68e249f4ab98a3fe6aeff5ed6e
title: Turn On Forecasting Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/forecasting_agent_turn_on.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.forecasting_agent_turn_on.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3bd8f201300a33ec6e9b8f0137ed2858c41da36c6d8f06b496b34e67adb72b6a
description: Help your sales team close quota gaps and accelerate submissions with AI-guided weekly forecasting.
products:
  - Sales Cloud
release: "264"
---
# Turn On Forecasting Agent

Help your sales team close quota gaps and accelerate submissions with AI-guided weekly forecasting.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Agentforce for Sales add-on and in Agentforce 1 Edition.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d16132e64">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16132e64 ">To turn on Forecasting Agent:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16132e64 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Turning on Forecasting Agent turns on showing the Ask Agentforce menu and drafting forecast submission notes and activates Sales Agent.

Before you turn on Forecasting Agent, turn on these features.

- Agentforce: Allows Forecasting Agent to guide your sales team. Forecasts Settings includes a redirection to turn on Agentforce if it isn't turned on.
- Opportunity Score: Allows the agent to identify opportunities under risk or positive deals to focus upon based on a predictive model.
- Forecast Submissions: Allows reps draft forecast submission notes with AI.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_pipe_visibility-264-0-0-production-enus/76b491a7-c350-4faf-85d7-6caf4bb5c527/images/icon_note.png)

Note For Forecasting Agent to highlight key changes in your pipeline and forecasts, track field history for the Amount, Stage, Forecast Category, and Close Date fields in the Opportunity object and enable Historical Trending for Forecasting Item.

1. From Setup, in the Quick Find box, enter and select **Forecasts Settings**.
2. In the Forecasting Agent section, click **Edit**.
3. Turn on Forecasting Agent and click **Save**.

#### See Also

- [Agentforce for Sales Setup](https://help.salesforce.com/s/articleView?id=sales.einstein_copilot_for_sales.htm&type=5&language=en_US)
- [Set Up Opportunity Score](https://help.salesforce.com/s/articleView?id=sales.pipeline_inspection_opportunity_scoring_setup.htm&type=5&language=en_US)
- [Track Object Field History](https://help.salesforce.com/s/articleView?id=xcloud.tracking_field_history_for_standard_objects.htm&type=5&language=en_US)
- [Set Up Historical Trend Reporting](https://help.salesforce.com/s/articleView?id=xcloud.reports_historical_setup.htm&type=5&language=en_US)
- [Allow Pipeline Forecast Submissions](https://help.salesforce.com/s/articleView?id=sales.forecasts3_submissions_setup.htm&type=5&language=en_US)
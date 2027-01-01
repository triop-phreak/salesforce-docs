---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5d74f1fe2ef213163bf53be5fbc17224d8d2a89e2d4466aaf71547bc30dc577a
title: Considerations for Setting Up Forecasting Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/forecasting_agent_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.forecasting_agent_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 402f49282b2a5fe19f50928ba4563cb946d01939d77f8989e3928f5a030fe4a0
description: Keep these considerations in mind before setting up Forecasting Agent.
products:
  - Sales Cloud
release: "264"
---
# Considerations for Setting Up Forecasting Agent

Keep these considerations in mind before setting up Forecasting Agent.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Agentforce for Sales add-on and in Agentforce 1 Edition.</td></tr></tbody></table>

## General Considerations

- To enable the conversational agentic forecast experience, you must turn on Opportunity Scoring.
- Editing forecast categories from the opportunity list panel is turned off by default. To turn it on, go to Setup, in the Manage Forecast Rollups section on the Forecast Settings page, enable Allow Forecast Category Edits.
- If a forecast cell has zero opportunities, zero forecast, or a zero amount, cell-specific templates aren’t available.
- Agent utterances aren’t supported for the top row that shows the aggregation of all periods, or for forecasts grouped by product.
- Be aware that AI-generated summaries and insights can contain inaccuracies. Always review agent recommendations carefully before submitting your forecast to avoid reporting errors.

## Slack Digest Considerations

- To automatically send weekly forecast digests on Slack, connect Slack to your Salesforce org and connect Slack to Sales Agent.
- The Slack digest highlights key pipeline and forecast changes that happened in the last 7 days.

## Limitations

- You can’t make forecast adjustments conversationally.
- Opportunities with a medium opportunity score don’t appear in the high-risk or quick-win buckets.
- The agent shows only the top opportunities or anomalies, not the full list. For example, when it summarizes a team’s forecast submissions, it highlights only the top 3 submission anomalies by value.
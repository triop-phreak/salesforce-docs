---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 412ac037dfea0336893772c688cbf37d71efd01af4bf03427b063b4c3ddf44da
title: Considerations for Setting Up Deal Insights
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/pipeline_inspection_deal_risk_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.pipeline_inspection_deal_risk_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 15a6daa235baef7b3574fe38b0d54c4ede10edc11c2e070538c82115c39add2e
description: Review important considerations before you set up Deal Insights.
products:
  - Sales Cloud
release: "264"
---
# Considerations for Setting Up Deal Insights

Review important considerations before you set up Deal Insights.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> editions with Sales Cloud. AI-powered insights also require an Agentforce edition or the Agentforce add-on for your edition.</td></tr></tbody></table>

## General Considerations

- Basic insights evaluate quantitative rules on structured metrics and historical data. These insights don't use Artificial Intelligence (AI) credits.
- Basic insights support up to 400,000 opportunities. Orgs above that volume don't receive full statistical processing for every opportunity.
- To generate AI-powered insights, turn on Agentforce.
- The Alerts column in Pipeline Inspection shows risk-based signal alerts. Positive signals remain stored and don't appear in that column.
- AI insights update when a new video call is available. Basic insights update at least once a day, including when the deal has no changes. The history of these updates is kept for later analysis.

## Access and Security Considerations

- Deal insights are visible to users who can access the opportunity. That includes the opportunity owner, users higher in the role hierarchy, opportunity team members, and users the opportunity is shared with.
- To view deal insights, give users access to Pipeline Inspection or turn on Pipeline Forecasting.
- To generate AI-powered insights, assign the Momentum Premium Conversation Capture and Intelligence permission set.
- To let users view insight descriptions, assign the View Deal Insight Details in Pipeline Inspection permission set. This permission set is included in the Pipeline Inspection add-on.
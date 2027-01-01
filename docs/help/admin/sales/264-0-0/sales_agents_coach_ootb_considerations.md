---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 76f7b1ed36976399a8ce4b43c924b3c9eb76f64f0d58900b0b14f05b7ab69db7
title: Considerations for Receiving Coaching for Ready-To-Use Scenarios
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/sales_agents_coach_ootb_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.sales_agents_coach_ootb_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 52ec48ab6e1e8ea882698cfad5bd19620b4112e703a3f38d5653fff53449d103
description: Review these considerations and limitations for Opportunity coaching.
products:
  - Sales Cloud
  - Agentforce
release: "264"
---
# Considerations for Receiving Coaching for Ready-To-Use Scenarios

Review these considerations and limitations for Opportunity coaching.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Foundations or Agentforce 1 Editions.</td></tr></tbody></table>

- Opportunity Stage is a customizable field in Salesforce. The stage names used by Agentforce Sales Coach align with standard opportunity stages provided by Salesforce. If you have customized opportunity stages, some text outputs, prompt templates, subagents, and agent action names likely won't match your custom stages.
- Agentforce Sales Coach ready-to-use scenarios are built to coach sales reps on opportunities in these stages.
    - Qualification
    - Needs Analysis
    - Proposal/Pricing Quote
    - Negotiation/Review
- Be sure to review the prompt templates and referenced CRM data, and update the instructions to reflect your selling guidance and stages.
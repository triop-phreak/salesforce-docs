---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1e0846f7f7f78b8238e331fe46c8c7d19082430b1b1ac85784fe634428d05a16
title: How Personalization Works in an Agentic Portal
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/agentic_portal_personalization.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.agentic_portal_personalization.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0f6e3099d263fb3de63aaf4fd6b3bd1e35dd6951a64cc52b273d4cd1a5698fc4
description: Personalization changes what logged-in customers see and what the agent says, based on your Data Cloud data.
products:
  - Experiences
release: "264"
---
# How Personalization Works in an Agentic Portal

Personalization changes what logged-in customers see and what the agent says, based on your Data Cloud data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Aura and LWR Experience Cloud Sites</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enhanced Chat with the Einstein for Service, Einstein Platform, Community, Community Plus, or Agentforce for Service add-on</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, Unlimited, and Developer Editions with Foundations or Agentforce 1 Editions. Access to some standard agent actions requires additional add-on licenses.</td></tr></tbody></table>

Personalization needs Data Cloud. You choose two things in the Personalization section of the wizard: a Data Graph and a greeting prompt template. The Data Graph supplies the customer fields, such as name or loyalty tier. The greeting prompt template shapes the personalized greeting.

The portal headline works with personalization in two ways. The headline you enter is static text. Guest users always see it. When personalization and a Data Graph are on, logged-in users see a personalized greeting instead. If no personalization data is available for a customer, the portal falls back to the static headline.

If personalized recommendations don't appear, Data Cloud is probably off or no Data Graph is selected. For help, see [Troubleshoot Agentic Portal Setup](https://help.salesforce.com/s/articleView?id=experience.agentic_portal_troubleshoot.htm&release=264.0.0&type=5 "Resolve common issues that block the wizard or the deployed portal.").

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_example.png)

Example

A retail portal selects the Loyalty Data Graph and a greeting template. A logged-in customer sees a greeting that uses their name. A guest sees the static headline.
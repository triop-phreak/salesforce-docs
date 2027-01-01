---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e6d508ae2ae490ba2f78993490ca85154bfd6db538313c1884698ad06cbe9d17
title: Get Started with Marketing Campaigns and Flows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_campaigns_flows_concepts.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_campaigns_flows_concepts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0bd0c57f49d6ddd18bc2472cc8f5e1d56bf1ad401ae0e87eaa99fcd5bde8b5f0
description: Kick-start your marketing efforts with a centralized campaign hub where you can design and automate content. Each marketing campaign starts with a flow. Flows automate content distribution and data collection.
products:
  - Marketing
release: "264"
---
# Get Started with Marketing Campaigns and Flows

Kick-start your marketing efforts with a centralized campaign hub where you can design and automate content. Each marketing campaign starts with a flow. Flows automate content distribution and data collection.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Salesforce <strong class="uicontrol">Enterprise</strong> and <strong class="uicontrol">Unlimited</strong> Editions with Marketing Cloud Next <strong class="uicontrol">Growth</strong> or <strong class="uicontrol">Advanced</strong> Edition, and in <strong class="uicontrol">Starter</strong>&nbsp;and&nbsp;<strong class="uicontrol">Pro Suite</strong>&nbsp;Editions. Your edition determines the options that you have.</span></td></tr></tbody></table>

## Definitions

Campaigns and flows work together to organize and automate your marketing efforts, but they’re two distinct objects in Salesforce. A campaign can relate to multiple flows, but each flow can relate to only one campaign.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:20%"> <col style="width:40%"> <col style="width:40%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Campaign</td><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">An object that organizes the assets and metadata comprising a marketing effort.</td><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Performance metrics for related assets roll up to a campaign.</td></tr><tr class=""><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Flow</td><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">A series of automated actions represented like a flow chart on an interactive canvas.</td><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">For marketers, a flow can automate message sends and follow-up tasks, such as record creation or lead routing.</td></tr><tr class=""><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Marketing Flow</td><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">A flow that is used for marketing purposes, such as content distribution.</td><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">A term used in Salesforce Help to differentiate a flow for marketing purposes from a traditional flow that admins create. As part of creating a campaign, you also create a flow. To get the most out of reporting, make sure that marketing flows are always related to a campaign.</td></tr></tbody></table>

- **[Campaign Record vs. Flow Canvas](https://help.salesforce.com/s/articleView?id=mktg.mktg_campaigns_ref.htm&release=264.0.0&type=5)**  
    A campaign record includes a detailed summary for each flow that's designed to reflect certain elements from the Flow Builder canvas. Some features and settings that appear in Flow Builder aren't available on the campaign, and vice versa. A campaign also includes a comprehensive overview to help you keep tabs on campaign content across flows, and monitor campaign performance.
- **[Work with Campaigns](https://help.salesforce.com/s/articleView?id=mktg.mktg_campaigns_working.htm&release=264.0.0&type=5)**  
    When you create a marketing campaign, the first task is to decide what flow to start with. You can add more flows to your campaign as you go and each flow can be as simple or as complex as you need.
- **[Work with Marketing Flows](https://help.salesforce.com/s/articleView?id=mktg.flow_distribute_sharing.htm&release=264.0.0&type=5)**  
    Flows are an independent object in Salesforce and they have a wide variety of use cases. In marketing, campaigns and flows are designed to work together to organize marketing efforts, automate content distribution, and report outcomes.
- **[Tools for Tracking and Reporting on Campaigns](https://help.salesforce.com/s/articleView?id=mktg.mktg_campaigns_reporting_ref.htm&release=264.0.0&type=5)**  
    Marketing Cloud Next offers tools to help you monitor and track campaign success over time.
- **[Manage Campaigns and Flows with Marketing Calendar](https://help.salesforce.com/s/articleView?id=mktg.mktg_track_campaigns_with_calendar.htm&release=264.0.0&type=5)**  
    Use the Marketing Calendar to view scheduled campaigns and segment flows, create object calendars for shared campaign visibility, and control which flows appear through list views.
- **[Marketing Cloud Engagement Journeys and Campaigns](https://help.salesforce.com/s/articleView?id=mktg.mktg_campaigns_journeys.htm&release=264.0.0&type=5)**  
    Use the campaign object as a shared workspace across Marketing Cloud Engagement and Marketing Cloud Next. Associate journeys to a campaign to streamline workflows and facilitate in-depth reporting.
- **[Connect a Personalization Campaign to a Marketing Campaign](https://help.salesforce.com/s/articleView?id=mktg.mktg_campaigns_personalization_connect.htm&release=264.0.0&type=5)**  
    Enhance marketing campaigns by creating and connecting Personalization campaigns.
- **[Use AI in Campaigns and Flows](https://help.salesforce.com/s/articleView?id=mktg.mktg_ai_in_campaigns_and_flows.htm&release=264.0.0&type=5)**  
    Create campaigns by using generative AI. Create content, define your audience, and use AI arbitration to maximize campaign engagement and reach your goals.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d1c989c97536d736050808270390f10ead2cab6288c4e9dc983c1dc15b64ed1e
title: Campaign Record vs. Flow Canvas
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_campaigns_ref.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_campaigns_ref.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 04e5e9d97f0eddd9fffe58fff8d266a045ab6720edb5a59d73135aa284b60627
description: A campaign record includes a detailed summary for each flow that's designed to reflect certain elements from the Flow Builder canvas. Some features and settings that appear in Flow Builder aren't available on the campaign, and vice versa. A campaign also includes a comprehensive overview to help you keep tabs on campaign content across flows, and monitor campaign performance.
products:
  - Marketing
release: "264"
---
# Campaign Record vs. Flow Canvas

A campaign record includes a detailed summary for each flow that's designed to reflect certain elements from the Flow Builder canvas. Some features and settings that appear in Flow Builder aren't available on the campaign, and vice versa. A campaign also includes a comprehensive overview to help you keep tabs on campaign content across flows, and monitor campaign performance.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Salesforce <strong class="uicontrol">Enterprise</strong> and <strong class="uicontrol">Unlimited</strong> Editions with Marketing Cloud Next <strong class="uicontrol">Growth</strong> or <strong class="uicontrol">Advanced</strong> Edition, and in <strong class="uicontrol">Starter</strong>&nbsp;and&nbsp;<strong class="uicontrol">Pro Suite</strong>&nbsp;Editions. Your edition determines the options that you have.</span></td></tr></tbody></table>

## Campaign Record: Navigation

In the campaign sidebar, access the campaign overview, find related assets, and switch between flows. After an admin adds performance components to campaign layouts, the sidebar is where you can find available campaign metrics.

The sidebar also contains these items, when they're available.

- Campaign Insights—Engagement data across flows in your campaign, such as email opens and clicks. See [Set Up Marketing Performance Intelligence](https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_marketing_performance.htm&language=en_US).
- Conversation Insights—Reply rate and conversation metrics for two-way campaign messages. See [Track Conversational Campaign Engagement with Conversation Insights](https://help.salesforce.com/s/articleView?id=mktg.mktg_conversation_insights.htm&release=264.0.0&type=5 "Conversation Insights shows how recipients reply to two-way campaign messages across Email, SMS, WhatsApp, and Rich Communication Services (RCS). Review the unique reply rate against deliveries and the number of conversations the campaign started.").
- Influenced Opportunities—Revenue attributed to a campaign with Opportunity Influence. See [Enable Opportunity Influence](https://help.salesforce.com/s/articleView?id=mktg.mktg_campaigns_opp_influence_enable.htm&language=en_US).

![The campaign record showing the sidebar options.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/mktg_all/images/mktg_campaign_record.png)

## Campaign Record: Overview

From the Overview tab in the sidebar, review performance insights and deliverability insights (1). If Opportunity Influence is enabled, you can access influenced opportunity records from here. In the Content section, get an at-a-glance view of your campaign content across flows (2). For any piece of content, review its status and which flows it's used in.

![The campaign overview showing the performance and content sections](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/mktg_all/images/mktg_campaign_overview.png)

## Campaign Record: Flow Summary

The main content area of a campaign record shows the flow summary. The components vary depending on the type of flow you’re working with, but you can always open the flow in Flow Builder from the campaign.

The summary shares information about the Start element of the flow, as well as any message or time-based wait elements. When a flow contains more than 5 elements, the messages are listed in a table.

![A segment flow summary shows the Schedule and Start sections.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/mktg_all/images/mktg_campaigns_message.png)

For most basic campaigns, add message or wait elements in the Next Steps section of the campaign record.

![Next Steps section shows on a campaign record with message options.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/mktg_all/images/mktg_campaigns_add_message.png)

## Flow Builder: Canvas

To add additional content or actions to a flow and to configure certain wait elements, work in Flow Builder. Flows can support advanced elements, such as decision branching. For details about available flow elements, see [Flow Builder Elements for Marketing](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_mktg.htm&type=5&language=en_US).
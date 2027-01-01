---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 895e939f6c4b384f56b51d5bae9992f18f60914947daf04bc83379247d7d7dfa
title: Use Campaigns with Other Clouds
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/campaigns_use_cases_other_clouds.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.campaigns_use_cases_other_clouds.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a565328b96d434b57fc21a6c3663e604152547e8b6719200d39731905af45a2f
description: For a more comprehensive picture of your marketing-to-sales funnel, you can align Salesforce campaigns to Marketing Cloud Engagement and Account Engagement.
products:
  - Sales Cloud
release: "264"
---
# Use Campaigns with Other Clouds

For a more comprehensive picture of your marketing-to-sales funnel, you can align Salesforce campaigns to Marketing Cloud Engagement and Account Engagement.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions</td></tr></tbody></table>

![Salesforce Campaigns + Account Engagement](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/images/icon_example.png)

Salesforce Campaigns + Account Engagement

Socks Unlimited supplies socks to a variety of retailers in the United States. The company wants to nurture prospects that they met at a recent trade show in Boston. Marketing manager Priya wants to use Engagement Studio to automate the process.

Before Priya builds her engagement program, she creates a Salesforce campaign called Trade Shows. She uses this campaign as a parent campaign and creates child campaigns to track events including NE Trade Show 2021.

In Account Engagement, she builds an engagement program that sends a series of emails, forms, and event invitations. When Engagement Studio sends an email, the prospect is added as a campaign member to NE Trade Show 2021 with a Sent status. Other actions update the custom campaign member status each time the prospect interacts with another asset. Another action scores prospects as they move through the program.

When a prospect’s score is good enough to be considered marketing qualified, the prospect is assigned to a Socks Unlimited sales rep. Then, tracking continues into the sales funnel.

When it comes time to report her progress, Priya can use Engagement Studio reporting together with Salesforce campaign reports to identify where the trade show prospects are responding best. The rollup metrics in the hierarchy that she created can also tell her whether the Boston trade show yielded more engagement than other events that her team attended.

![Salesforce Campaigns and Marketing Cloud Engagement](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/images/icon_example.png)

Salesforce Campaigns and Marketing Cloud Engagement

Floor manager Don just learned that his car dealership is finally getting more inventory of the newest hatchback that people come in asking about. He wants to set up his sales reps for success. They need high-quality, branded content so that they can follow up with folks who expressed interest. He calls Liliana in corporate marketing and finds out that she’s already a step ahead.

A while back, Liliana used Distributed Marketing tools to create a personalized customer journey in Marketing Cloud Engagement and connected it to a Sales Cloud campaign. She gives Don the name of the campaign, which he can share with his reps. Now anyone with access to the Sales Cloud campaign can add a campaign member and customize the email content from Liliana’s marketing journey.

Don’s potential customers get great looking content from his sales reps, and Liliana can track the journey metrics and campaign performance from corporate.

Connect Salesforce campaigns to Account Engagement with [Connected Campaigns](https://help.salesforce.com/s/articleView?id=sales.campaigns_pardot_alignment_parent.htm&release=264.0.0&type=5 "If you’re new to Salesforce and Account Engagement, the Connected Campaigns feature is already partially enabled. Connect campaigns to save time, reduce clutter, and access valuable cross-product features. For example, work with Campaign Influence attribution models, Engagement History, and Einstein Campaign Insights for a complete view of your business. Plus, you can work with prospects and engagement data without leaving Salesforce.").

Connect Salesforce campaigns to Marketing Cloud Engagement with [Distributed Marketing](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_distributed_marketing.htm&type=5&language=en_US).
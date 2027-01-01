---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b9f526adb65a64dd3afb1d916e08f4d3e002aaf40567854ce4ea143e6c676489
title: Campaign Influence 1.0
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/campaigns_influence_original.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.campaigns_influence_original.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2f851a5af0e475bbb273818b7c502ed40c7ce1081d8bb637b6d15a5c7d6117ae
description: Campaign Influence 1.0 helps identify the return on your campaign investments. It uses the Campaign Influence object to make connections across contacts, campaigns, and opportunities. Campaign Influence 1.0 isn’t supported in Lightning Experience. To track influential campaigns in Lightning Experience, switch to Customizable Campaign Influence.
products:
  - Sales Cloud
release: "264"
---
# Campaign Influence 1.0

Campaign Influence 1.0 helps identify the return on your campaign investments. It uses the Campaign Influence object to make connections across contacts, campaigns, and opportunities. Campaign Influence 1.0 isn’t supported in Lightning Experience. To track influential campaigns in Lightning Experience, switch to Customizable Campaign Influence.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/images/icon_important.png)

Important For new users, Customizable Campaign Influence is enabled by default. Not sure which version of Campaign Influence you have?

Search Setup for campaign influence, and check the available pages. If the Model Settings page appears, you’re using [Customizable Campaign Influence](https://help.salesforce.com/s/articleView?id=sales.campaigns_influence_customizable.htm&release=264.0.0&type=5 "Campaign Influence is a tool that helps you attribute a percentage of success to influential campaigns. Two versions are available: Campaign Influence 1.0 for Salesforce Classic and Customizable Campaign Influence for Classic and Lightning Experience. The customizable version offers more flexibility in how you assign influence to your marketing activities.").

## Primary Campaign Source

Only one campaign in a related list can be marked as the primary campaign source, because it allocates 100% of the attribution to the selected campaign. When you mark a campaign as primary, it’s added to the Primary Campaign Source field on the opportunity. For more flexibility, check out Customizable Campaign Influence.

Opportunity statistics, such as Opportunities in Campaign and Won or Closed values, appear only on the campaign marked as the primary source. Opportunity statistics don’t appear on other influential campaign records.

Before you select a primary source campaign, consider workflows or Apex rules that are triggered by changes to an opportunity record.

## Auto-Association Settings

With Campaign Influence 1.0, you can choose whether to enable auto-association. When it’s turned on, influential campaigns are automatically added to an open opportunity record when a campaign’s related contact is assigned an opportunity contact role. You can also apply rules that specify which types of campaigns are considered influential.

- In the Campaign Influence Eligibility Limits section, the time frame field specifies a time period during which a campaign is considered influential. The time frame is the number of days between the date that a contact is added to a campaign and when a related opportunity is created.
- Eligibility limits work only when a contact is related to a campaign first and then assigned an opportunity contact role. Auto-association ignores contacts who are added to campaigns after the related opportunity is created.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/images/icon_example.png)

Example Admin Kim enables auto-association and enters a Campaign Influence time frame of 10 days. Customer Gerrie engages with an email and their contact record is added to the New Services campaign on June 15. The next day, Gerrie talks to Parul in Sales, and Parul adds them to an opportunity and assigns an opportunity contact role. The New Services campaign is automatically added to the Campaign Influence related list.

![Auto-association setup includes 10 days in the time frame field and the rule Type equals Email or Webinar.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/sales_core/images/campaigns/campaigns_influence_auto-association_example.png)

If Parul doesn’t assign an opportunity contact role to Gerrie, the campaign isn’t added to the related list by auto-association. If Gerrie waits until June 26 to contact Sales, the campaign isn’t considered influential, so it isn’t added to the related list.

- **[Configure Campaign Influence](https://help.salesforce.com/s/articleView?id=sales.campaigns_influence_setup.htm&release=264.0.0&type=5)**  
    To enable Campaign Influence 1.0, add the Campaign Influence related list to Opportunity page layouts and decide whether to configure the optional auto-association settings.
- **[Add Campaign Influence Manually](https://help.salesforce.com/s/articleView?id=sales.campaigns_influence_using.htm&release=264.0.0&type=5)**  
    You can track campaign influence manually by adding it to the Campaign Influence related list. When you add to a campaign manually, you don’t select a specific contact, so names and campaign member statuses aren’t shown.
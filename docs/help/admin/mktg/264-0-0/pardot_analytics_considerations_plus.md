---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e7818cabb5fb323bc883858c792ff07501268bdc59193f0d48a9d1a64fed9e35
title: Considerations for B2B Marketing Analytics Plus
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_analytics_considerations_plus.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_analytics_considerations_plus.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 62a751f9778e24088dca8a6cbc6a4e4a9d596b12a6a380005d6024ec9b102d56
description: Before you start using B2B Marketing Analytics Plus, review these considerations.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Considerations for B2B Marketing Analytics Plus

Before you start using B2B Marketing Analytics Plus, review these considerations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <span>Account Engagement <strong>Premium</strong> Edition</span>.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <span>Account Engagement <strong>Plus</strong> and <strong>Advanced</strong> Editions</span> with the B2B Marketing Analytics Plus add-on.</td></tr></tbody></table>

## Before You Start

- Data Sync must be turned on for Account Engagement objects to send data to your B2B Marketing Analytics Plus apps.
- You must be using Customizable Campaign Influence.
- Data Requirements for Account-Based Marketing App: 400 closed/won opportunities.
- Data Requirements for Marketing Campaign Intelligence App: 400 engagement activities for completed or in-progress campaigns.
- Some dashboard widgets require that you use Opportunity Contact Roles (OCRs). If you don’t use OCRs, these widgets don’t show data.

## Using B2B Marketing Analytics Plus

- It takes some time to create an app, so CRM Analytics notifies you via email that the job is complete. If there was an error, you can find more information in the email or in the Data Manager.
- If app creation timed out, try extending the allowed timeframe in Analytics Settings. Go to Salesforce Setup, search for **Analytics**, and select **Settings**. Enter a larger value in the **Maximum number of hours an app can be in progress field**.
- The objects B2BMktActivity and B2BMktProspect are available via the SFDC Local connector and are replicated every 24 hours by default.
- For best performance, consider scheduling replication at different times for different objects.
- To save resources, CRM Analytics uses an incremental data sync by default. Only a few scenarios, such as org migration, trigger a full sync. You can choose the sync method or schedule a periodic full sync.
- When you edit or create a dataflow that references the B2BMktProspect or B2BMktActivity object, an error message sometimes appears. Dismiss the warning, and continue as normal.
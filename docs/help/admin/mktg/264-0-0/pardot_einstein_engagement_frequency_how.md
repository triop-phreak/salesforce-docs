---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1b294f16a49bca06dc226ea5000b717fd20e8705ebd937fb7a9eb34c17d4bf30
title: How Einstein Engagement Frequency Works
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_einstein_engagement_frequency_how.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_einstein_engagement_frequency_how.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 404b1b6bf95f2316d96ffe5b57aabd3ae70787efc3bd2eb7ae50c0313576fe34
description: "Einstein Engagement Frequency (EEF) considers a prospect’s email engagement data from the past 90 days. The model then focuses on the past 28 days of engagement data to create a status: undersaturated, on target, or saturated."
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# How Einstein Engagement Frequency Works

Einstein Engagement Frequency (EEF) considers a prospect’s email engagement data from the past 90 days. The model then focuses on the past 28 days of engagement data to create a status: undersaturated, on target, or saturated.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Account Engagement <strong>Advanced</strong> and <strong>Premium</strong> Editions</span> with Salesforce <strong>Enterprise</strong>, <strong>Performance</strong>, or <strong>Unlimited</strong> Edition</td></tr></tbody></table>

## Data Requirements and Usage

- To build your model, we use marketing email send data only. Marketing email includes list email sends, and emails sent through Engagement Studio and Salesforce Engage. Data from emails marked operational isn’t used to build your Einstein Engagement Frequency model.
- EEF can generate a model and assign a status from 28 days of engagement data, but it works best after 90 days. More data fills gaps and helps the model identify trends.
- You have a customized version of the model that’s trained on your data alone. Data from one Salesforce customer doesn’t affect behavior for another Salesforce customer. While model training happens for each customer on their own data, the initial development of the model is validated with a representative set of pilot customers’ data.
- The model requires five or more variations of email sends within a 28-day period, based on at least 10 recipients in each group. It’s not sufficient to provide 90 days of data when you regularly send the same emails without variation to the same group of people only.
- The EEF model scans email sends for open, click, bounce, and unsubscribe rates for each recipient.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_example.png)

Example Tamari regularly sends tailored emails to her customers. She maintains a single list of customers that’s segmented by their location and interests. She sends about four types of emails based on customer preferences. She sends some combination of weekly product spotlight newsletters, back-in-stock reminders, birthday coupons, and seasonal shopping guides. Because the segmentation rule changes who receives each email type, she has enough data to build an EEF model.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_example.png)

Example James uses a single Engagement Studio program to nurture his company’s prospects with timely emails. Customers get one welcome email, and then they receive one of two emails depending on how they engaged with the welcome email. Positive engagement leads to a third email. If they don’t engage with the second email, they’re removed from the program. This program contains only four email variants, which is insufficient for EEF to build a model. To meet the data requirement, James can add a branch to the engagement program, create a second engagement program, or schedule one-off email sends.
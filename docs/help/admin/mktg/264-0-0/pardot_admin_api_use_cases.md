---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2b1e0b7e566de30e68f16c6ed55ce8dab77909413f2980d588191cab79af804c
title: Account Engagement API Use Cases
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_admin_api_use_cases.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_admin_api_use_cases.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: df0f6b26749eb26625ac1486adb8924c8bb559424381fea4d49c2cedbc48b22a
description: Use the API to extend Account Engagement to fit your business needs. To help you get started, here are a few common use cases here.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Account Engagement API Use Cases

Use the API to extend Account Engagement to fit your business needs. To help you get started, here are a few common use cases here.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Account Engagement <strong>Growth</strong>, <strong>Plus</strong>, <strong>Advanced</strong>, and <strong>Premium</strong> Editions</span></td></tr></tbody></table>

## Data Augmentation

Automate data clean up tasks, such as normalizing picklist values, capitalizing names, and formatting phone numbers. You can also add data from your vendors by updating prospects via the API.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_example.png)

Example

Your manager asks you to fix all prospect name fields that are in all uppercase or lowercase. You’re also asked to update prospect scores regularly, based on an internal scoring tool. You write some code that checks each prospect name and updates the capitalization. You set it up to run each time a prospect is added, keeping the database neat. You then set up an integration between your internal scoring tool and Account Engagement that updates the prospect score field every day.

Related objects:

- Prospect: get prospect data, update prospect field values

## Advanced Reporting

Automate exporting visitor data to your own external analytics tools for richer insights.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_example.png)

Example

The marketing team wants a detailed analysis of web analytics to help plan their budget for targeted web ads. You automate a bulk export of visitor data, and then import it into your company’s analytics tool at regular intervals.

Related objects:

- Visitor Activity (via the Export API)
- Prospect: get prospect data
- Prospect Account: get prospect account data

## Enhanced Segmentation

Target the right groups of prospects so that you can optimize your messaging and personalization. If another system contains most of your data, you can segment prospects in that system instead of Account Engagement. In this case, use the API to get the prospect data that you need. Do your segmentation analysis, and update the prospects. Then, import the updated prospects into Account Engagement and add them to lists for engagement programs and other marketing efforts.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_example.png)

Example

A marketing manager at your company wants to create a list for a new marketing initiative, but the information for the segmentation criteria is hosted somewhere else. The manager gives you a list from an external database, and the list includes prospect IDs. You use the Create operation with the List object and create a segmentation list in Account Engagement.

Related objects:

- Prospect: get prospect IDs
- List: Read or Create the List for the segment
- List Membership: Add or remove prospects from the list
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d4d0a558a6bc1c9f2ca3669b9b79e04f4e886ccf8ce272442d2b8d7a6011cc1a
title: How Einstein Send Time Optimization Works
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_einstein_send_time_how_it_works.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_einstein_send_time_how_it_works.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 940f165850d588d18467c5995cbf6577ca637e6ebedac93bfa4869c1ee4a1787
description: Einstein evaluates historical email engagement data to recommend an optimal send time for the individual prospects on your lists.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# How Einstein Send Time Optimization Works

Einstein evaluates historical email engagement data to recommend an optimal send time for the individual prospects on your lists.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Account Engagement <strong>Advanced</strong> and <strong>Premium</strong> Editions</span> with Salesforce <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

## Data Usage and Requirements

To optimize email sends, Einstein evaluates engagement behavior from your prospects. Evaluated metrics include sends, opens, clicks, unsubscribes, spam complaints, and their associated timestamps. We also weigh metadata on the frequency of your email sends. Einstein doesn’t consider demographic data, email content, or any data purchased or collected from third parties.

To build your model, we use marketing email send data only. Marketing email includes list email sends, and emails sent through Engagement Studio and Salesforce Engage. Data from emails marked operational isn’t used to build your Einstein Send Time Optimization model.

Einstein Send Time Optimization requires 90 days of email engagement metrics for each prospect.

## How It Works

When you turn on Einstein Send Time Optimization, the model starts to evaluate your prospects’ email engagement data. To be considered by the model, a prospect must have at least one engagement activity in the past 90 days. Optimization results improve when more engagement activities fall within that 90-day period. If a prospect is new or hasn’t engaged with you recently, Einstein selects a randomized send time recommendation. The recommended time is based on your customers’ aggregate email engagement data.

Each time you select an Einstein Optimized email send in the enhanced email experience, the prospect’s email address goes into Einstein’s most recently updated model. The model determines an ideal send time for that individual prospect. Account Engagement saves the recommendation as a scheduled send time and adds the prospect to a sending queue. To take advantage of the most recent engagement data, we repeat this process every time you send an Einstein Optimized email.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_example.png)

Example

Angelica wants to send a webinar invitation to 100 prospects. The webinar takes place on March 11, and RSVPs are needed by March 1. She wants to allow the maximum time frame for sending and still provide time for replies to come in. She sets the start time for February 15 at 7 AM and the time frame for 168 hours.

That morning, Einstein evaluates available data and identifies recommended send times for 93 prospects. The remaining 7 prospects didn’t have enough historical data for Einstein to identify an optimized time, so a randomized recommended send time is used. Throughout the week, Angelica checks the email report to see how many have been sent and already opened. She can also find the number of remaining emails queued for their send time.
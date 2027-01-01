---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f4ae6eb226cbed6fa5275d2ae69c5d8d1821f782a3bfc1b06c7df65a0208a48e
title: How Ranking Questions Work
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/concept_average_rank_calculation.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.concept_average_rank_calculation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6b5434c895a3fb438a2af7e041b430cab1866f02fea4db4f73aa9e92d33a8c1e
description: The average rank of an item in a ranking question is calculated based on its weight and the number of responses in which the item has the same rank.
products:
  - Feedback Management
  - Service Cloud
  - Cross Cloud
release: "264"
---
# How Ranking Questions Work

The average rank of an item in a ranking question is calculated based on its weight and the number of responses in which the item has the same rank.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small editions"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with the Survey Response Pack, Feedback Management - Starter, and Feedback Management - Growth licenses</td></tr></tbody></table>

An item’s average weight is calculated using the formula: `w1p1 + w2p2 + w3p3 + w4p4 / total number of responses`, where “w” is the weight of a rank and “p” is the number of responses in which the item has the same rank. The item with the highest average weight has the highest average rank. The items with lower average weights have gradually lower ranks.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/images/icon_note.png)

Note When you add items to a ranking question, a weight is automatically applied to each item. When you customize the weight of a ranking item, make sure that the highest rank has the highest weight, and the lower ranks have lower weights. For example, if you have four ranking items, the values look like this.

 
| Rank | Weight |
| --- | --- |
| 1 | 4 |
| 2 | 3 |
| 3 | 2 |
| 4 | 1 |
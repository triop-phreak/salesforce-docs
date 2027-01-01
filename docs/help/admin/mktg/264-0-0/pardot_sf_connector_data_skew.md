---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f96b025bd4a148146657980df886c32744b2cb4fff13f25e1e1add04ae630f59
title: Data Skew and Account Engagement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_sf_connector_data_skew.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_data_skew.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8ef53e01e376da24f07c2b995e1444451a8327171778a61317c38893bb7be390
description: When a record is associated with too many other records, it’s possible to experience issues from data skew. Data skew can cause many systemic problems, such as slow processing times, syncing issues, and interruptions to activity tracking.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Data Skew and Account Engagement

When a record is associated with too many other records, it’s possible to experience issues from data skew. Data skew can cause many systemic problems, such as slow processing times, syncing issues, and interruptions to activity tracking.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>All Account Engagement Editions</span></td></tr></tbody></table>

## Data Skew Threshold

The point at which a given record is associated with too many other records depends on the volume of data. To avoid issues, we recommend keeping the number of associated records under 10,000. The more associated records, the more likely it is that you see issues from data skew.

## Syncing Records from Salesforce

A record with data skew can cause issues when syncing Salesforce with your Account Engagement business unit. Depending on the situation, data skew can even prevent records from syncing entirely. To avoid problems, follow these recommendations.

- Distribute records evenly in Salesforce and in Account Engagement.
- Avoid automations that contribute to data skew. For example, don’t assign leads and contacts from Account Engagement to a general catch-all account record in Salesforce.
- Consider using Marketing Data sharing rules to prevent syncing records with data skew.

## Working with Tracking Code

Data skew can happen in Account Engagement if tracking code isn’t placed properly. When tracking code is placed on high-volume pages, the result can be a single prospect record associated with a large number of visitor records. To avoid this issue, place tracking code only on web pages that are key to your marketing efforts where tracking activity is valuable. Don’t place the code on more general pages, like your website’s home page.

#### See Also

- [Marketing Data Sharing](https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_setup_selective_sync_parent.htm&release=264.0.0&type=5 "Use Marketing Data Sharing to create rules for syncing a subset of leads, contacts, opportunities, and custom objects.")
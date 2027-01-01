---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a7f46dd27882dd6f53f7ea474e0cf8e34a8f7d7a87ce40331ca1dc7124c78d6b
title: Account Engagement and Salesforce API Usage
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_sf_connector_understanding.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_understanding.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b1d566948bd66b7f50e035305912f88254e9905276ead0d039f77cbcb744c538
description: The Salesforce connector makes it possible to share data between the platforms using an API.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Account Engagement and Salesforce API Usage

The Salesforce connector makes it possible to share data between the platforms using an API.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>All Account Engagement Editions</span></td></tr></tbody></table>

Each time Account Engagement accesses data with the Salesforce API, it’s considered a call. Many actions trigger an API call, including individual user activities, system and CRM actions, and data syncing.

Although Account Engagement API calls are tracked in the [API Calls Made Within the Last 7 Days](https://help.salesforce.com/s/articleView?id=000385367&type=1&language=en_US) report in Salesforce, they don’t count toward your Salesforce API limit. You can monitor API usage in your Salesforce System Overview.

If you sync a lot of records at once, they’re batched to reduce the number of calls.
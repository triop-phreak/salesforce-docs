---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1794a117f01a14d6be3bd1320f6e658ef320b2080328aacc97feaabdf4192204
title: Process Transaction Journals in Real Time
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/promotion_setup_processing_real_time.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.promotion_setup_processing_real_time.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f78cb255eacd52ac586401dc7608747d206966f22c1a23005febeeaf757ef1e9
description: The Transaction Journal Execution Business API lets you process transactions in real time as soon as members make a transaction. You can integrate the Connect API with apps that generate transactions for a sale or service.
products:
  - Loyalty Management
release: "264"
---
# Process Transaction Journals in Real Time

The Transaction Journal Execution Business API lets you process transactions in real time as soon as members make a transaction. You can integrate the Connect API with apps that generate transactions for a sale or service.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Loyalty Management</td></tr></tbody></table>

In the API, ensure that you enter values for all Transaction Journal fields that are used in the loyalty program process that processes the transaction journal. You can provide the details of multiple transactions in the API. Along with the required fields of Transaction Journal, enter the necessary value in the Journal Type field for every transaction. If program processes in your org also filter incoming transactions by journal subtype, enter the required value in the Journal Subtype field.

When the API receives transaction data, it creates unique Transaction Journal records for each transaction. Next, based on the journal type and subtype of each incoming transaction journal, the API triggers loyalty program processes. For each transaction journal, only active processes with matching journal type and subtype are triggered. After the transaction journal is processed, its status changes to Processed.

The points balances of members that are associated with the transaction journals are updated as soon as points are either credited to or debited from the member. You don't have to turn on the settings to update points balances in real time.

#### See Also

- [_Loyalty Management Developer Guide_: Promotion Setup Business API](https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/connect_resources_loyalty_program_realtime.htm)
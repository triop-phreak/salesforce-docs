---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d2d3631132275ba9a80b270a574cf38e2860032d775044ec218f325d556a2c34
title: Billing Considerations for CMDB Enterprise
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_cmdb_billing_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_cmdb_billing_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9812b0d61cdb13f80312de70a0d3fabca05219f54bd12a012231f033f47483b0
description: Salesforce meters active enterprise configuration items using a rolling activity window and reflects peak usage in Digital Wallet.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Billing Considerations for CMDB Enterprise

Salesforce meters active enterprise configuration items using a rolling activity window and reflects peak usage in Digital Wallet.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service that have CMDB and Service Graph enabled.</td></tr></tbody></table>

Salesforce calculates enterprise CI usage using the MAX aggregation method. MAX aggregation reflects the highest number of active enterprise configuration items recorded in a month. For more information on MAX aggregation method, see [Data Aggregation Types and Calculations in Digital Wallet](https://help.salesforce.com/s/articleView?id=xcloud.wallet_aggregation_types.htm&type=5&language=en_US).

Digital Wallet displays enterprise CI consumption under the CMDB Enterprise usage type. You can use Digital Wallet to:

- View active enterprise CI counts
- Monitor peak usage
- Track usage trends

For more information on how to access digital wallet from the Digital Wallet app or the Your Account app, see [Access Digital Wallet](https://help.salesforce.com/s/articleView?id=xcloud.wallet_access.htm&type=5&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_note.png)

Note Service Cloud's Billing and Metering service processes billing events from CMDB and sends them to Digital Wallet.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 81620b0fa736b460765c7849b3be4f636dce0e2343b843633c5a293add2a92fd
title: Data Cloud One Licenses
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_concept_data_cloud_one_licenses.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_concept_data_cloud_one_licenses.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d4feab459c0327f19535e6dd29b30af884f5e09f4dfad34a3de8c94c6b4d8033
description: Review the license requirements for both the home org and the companion org when setting up Data Cloud One.
products:
  - Consumer Goods
release: "264"
---
# Data Cloud One Licenses

Review the license requirements for both the home org and the companion org when setting up Data Cloud One.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

## Home Org Requirements

The home org is your primary org where Data Cloud is installed.

- Standard Retail Execution and Trade Promotion Management licenses.
- Data Cloud addon license: GenieDataPlatformStarter
- Data Cloud addon license: CdpCompanionConnections

## Companion Org Requirements

The companion org is the Enterprise Edition Salesforce org on the same instance as the Data Cloud home org that connects to the home org to receive shared data.

- Standard Retail Execution and Trade Promotion Management licenses.
- Data Cloud addon license: DataCloudOneCompanion
- User license: Remote Data Cloud User

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_important.png)

Important Don’t add standard Data Cloud licenses, such as GenieDataPlatformStarter or CdpCompanionConnections, to the companion org.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fa915ab80b424689106f1a1be97091bab99ed234681c33e19fc78553b7af1cce
title: Use the Get Data Cloud Segments for Targeting Invocable Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_data_360_taregt_segment_invocable_action.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_data_360_taregt_segment_invocable_action.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f4d416be54a12993d94fa28aa64ea4f146797c2b794f3884e02543d15c2c8e0c
description: Use the Get Data Cloud Segments for Targeting invocable action in Flow or Apex to fetch Data 360 segments. Then, create or update the ad target segment values.
products:
  - Media
release: "264"
---
# Use the Get Data Cloud Segments for Targeting Invocable Action

Use the Get Data Cloud Segments for Targeting invocable action in Flow or Apex to fetch Data 360 segments. Then, create or update the ad target segment values.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with Media Cloud — Advanced.</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_important.png)

Important Ad Targeting with Data 360 Audience Segments is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/?_ga=2.247987783.1372150065.1709219475-629000709.1639001992). Use of this pilot or beta service is at the Customer's sole discretion.

The action defaults to active segments in the default data space. Specify optional inputs to fetch another status or data space, restrict results by last-modified date, or paginate a large result set.
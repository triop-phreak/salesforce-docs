---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b1825b5ab936046e131165b8da2556b72ead228b2757f796c263e70275a57431
title: Embed Analytics for Consumer Goods Dashboards in Lightning Pages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/retail_admin_analytics_embedlightning.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.retail_admin_analytics_embedlightning.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5ba31efe57deb89bb2ce27cfbe1d87191f208ce0ed202b1848894ef4bac472cb
description: The Analytics for Consumer Goods app includes dashboards you can embed and access in Lightning Experience pages.
products:
  - Consumer Goods
release: "264"
---
# Embed Analytics for Consumer Goods Dashboards in Lightning Pages

The Analytics for Consumer Goods app includes dashboards you can embed and access in Lightning Experience pages.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> editions where Consumer Goods Cloud is enabled.</td></tr></tbody></table>

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_example.png)

Example

To embed the Store Insights dashboard on the Retail Stores page, use the following string in the Filter String box:

```
{"datasets":{"CG_Visit":[{"fields":["RetailStore.Id"],"filter":{"operator":"in","values":["$Id"]}}]}}
```

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_example.png)

Example

To embed the Store Insights dashboard on the Visits page, use the following string in the Filter String box:

```
{"datasets":{"CG_Visit":[{"fields":["RetailStore.Id"],"filter":{"operator":"in","values":["$PlaceId"]}}]}}
```

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_example.png)

Example

To embed the Whitespace Analysis dashboard on the Retail Stores page, use the following string in the Filter String box:

```
{"datasets":{"CG_OrderItem":[{"fields":["Order.AssessmentTaskOrder.AssessmentTask.Visit.RetailStore.RetailLocationGroupId"],"filter":{"operator":"in","values":["$RetailLocationGroupId"]}}]}}
```

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_example.png)

Example

To embed the Account Embedded dashboard on the Account page, use the following string in the Filter String box:

```
{"datasets":{"CG_RetailStore":[{"fields":["AccountId"],"filter":{"operator":"in","values":["$Id"]}}]}}
```

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_example.png)

Example

To embed the Store Embedded dashboard on the Retail Stores page, use the following string in the Filter String box:

```
{"datasets":{"CG_RetailStore":[{"fields":["RetailStore.Id"],"filter":{"operator":"in","values":["$Id"]}}]}}
```

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_example.png)

Example

To embed the Last Visit Store Performance dashboard on the Retail Stores page, use the following string in the Filter String box:

```
{"datasets":{"CG_Visit":[{"fields":["RetailStore.Id"],"filter":{"operator":"in","values":["$Id"]}}]}}
```

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_example.png)

Example

To embed the Last Visit Store Performance dashboard on the Visits page, use the following string in the Filter String box:

```
{"datasets":{"CG_Visit":[{"fields":["RetailStore.Id"],"filter":{"operator":"in","values":["$PlaceId"]}}]}}
```
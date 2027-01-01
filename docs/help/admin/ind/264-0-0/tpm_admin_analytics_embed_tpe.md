---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0ad3cdd84269fc31051c27870acb9789ca0ec9358d4c4a67d8387ea997a54d33
title: Embed Analytics for Trade Promotion Effectiveness
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_admin_analytics_embed_tpe.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_admin_analytics_embed_tpe.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d859e5bd995bcabf2a6fea67119c32e253f73b2151387e89823dbeda7ebe8efe
description: The Trade Promotion Effectiveness app includes dashboards that you can embed and access in Lightning Experience pages.
products:
  - Consumer Goods
release: "264"
---
# Embed Analytics for Trade Promotion Effectiveness

The Trade Promotion Effectiveness app includes dashboards that you can embed and access in Lightning Experience pages.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Consumer Goods Cloud Trade Promotion Management for an additional cost in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

For general instructions, see [Embed Dashboards in Lightning Pages](https://help.salesforce.com/s/articleView?id=analytics.bi_embed_lightning.htm&type=5&language=en_US).

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_example.png)

Example

To embed the Account Performance Summary dashboard on the Customer Business Plan page, use the this string in the Filter String box.

```java
{
	"datasets": {
		"CG_TPE_AccountPlan": [{
			"fields": ["Account.Id"],
			"filter": {
				"operator": "in",
				"values": ["$cgcloud__Account__c"]
			},
			"locked": null,
			"hidden": null
		}, {
			"fields": ["sales_org"],
			"filter": {
				"operator": "in",
				"values": ["$cgcloud__Sales_Org__c"]
			},
			"locked": null,
			"hidden": null
		}]
	}
}
```

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_example.png)

Example

To embed the Tactic Performance dashboard on the Advanced Promotions page, use this string in the Filter String box.

```
{
	"datasets": {
		"CG_TPE_Tactic": [{
			"fields": ["sales_org"],
			"filter": {
				"operator": "in",
				"values": ["$cgcloud__Sales_Org__c"]
			},
			"locked": null,
			"hidden": null
		}, {
			"fields": ["Account.Id"],
			"filter": {
				"operator": "in",
				"values": ["$cgcloud__Anchor_Account__c"]
			},
			"locked": null,
			"hidden": null
		}, {
			"fields": ["Promotion.cgcloud__Promotion_Template__c"],
			"filter": {
				"operator": "in",
				"values": ["$cgcloud__Promotion_Template__c"]
			},
			"locked": null,
			"hidden": null
		}]
	}
}
```

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_example.png)

Example

To embed the Product Performance dashboard on the Advanced Promotions page, use this string in the Filter String box.

```
{
	"datasets": {
		"CG_TPE_Promotion": [{
			"fields": ["sales_org"],
			"filter": {
				"operator": "in",
				"values": ["$cgcloud__Sales_Org__c"]
			},
			"locked": null,
			"hidden": null
		}, {
			"fields": ["Account.Id"],
			"filter": {
				"operator": "in",
				"values": ["$cgcloud__Anchor_Account__c"]
			},
			"locked": null,
			"hidden": null
		}, {
			"fields": ["Promotion.cgcloud__Promotion_Template__c"],
			"filter": {
				"operator": "in",
				"values": ["$cgcloud__Promotion_Template__c"]
			},
			"locked": null,
			"hidden": null
		}]
	}
}
```

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_example.png)

Example

To embed the Assortment Analysis dashboard on the Assortments page, use this string in the Filter String box.

```
{
	"datasets": {
		"CG_TPE_AccountPlan": [{
			"fields": ["Related.StoreAssortment.AssortmentId"],
			"filter": {
				"operator": "in",
				"values": ["$Id"]
			},
			"locked": null,
			"hidden": null
		}]
	}
}
```
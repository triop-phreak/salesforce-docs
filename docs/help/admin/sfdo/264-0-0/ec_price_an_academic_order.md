---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 694d485aaec5b563c80b8c2bd3677e05b67e42ea54333a94365521bb88dcb3f1
title: Price an Academic Order
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_price_an_academic_order.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_price_an_academic_order.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 20a7b6562c2c161590518c663aeefb0943331a7cf0608804cd7993826b1acd09
description: You can incorporate these pricing resources into your workflows to set up academic order pricing. For example, you can customize the expression set template to apply discounts.
products:
  - Education
release: "264"
---
# Price an Academic Order

You can incorporate these pricing resources into your workflows to set up academic order pricing. For example, you can customize the expression set template to apply discounts.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud, <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;language=en_US&amp;type=5#revenue_licenses_areas_and_features__billing_features_by_license" target="_blank">Revenue Cloud Advanced, and the Revenue Cloud Billing licenses</a>.</td></tr></tbody></table>

   
| Resource Name | Resource API Name | Type | Description |
| --- | --- | --- | --- |
| Pricing Procedure Template Expression Set | PricingProcedureTemplateExpressionSet | Expression Set Template | Provides a pricing procedure template for student fee calculations. |
| EduOrder | EduOrder\_stdctx | Context definition | Provides the context definition for events related to orders and order items. |
| Price Book Academic Interval Entries | Price\_Book\_Academic\_Interval\_Entries | Decision Table | Provides a decision table template for price book entries in an academic interval. |
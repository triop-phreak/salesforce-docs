---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 012c966e7d13d22ca9faf39d1be2da8d1dec1c17c256ef5330888fdd21d1b6d6
title: Personalized Merchandising
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_personalized_merchandising.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_personalized_merchandising.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c5b5ec7a8b4d88ba3e535f7a4944f6dccde3cf91188b152c96fea9fd0c467c44
description: Personalized merchandising is when B2C Commerce merchants offer customers promotion and content information via content slots based on past customer behavior. This past behavior is derived from active merchandising data.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Personalized Merchandising

Personalized merchandising is when B2C Commerce merchants offer customers promotion and content information via content slots based on past customer behavior. This past behavior is derived from active merchandising data.

Use Salesforce B2C Commerce to define content slot configurations. These content slot configurations can dictate how page slots are populated with promotional content based on which customer group a customer belongs to. Your configurations also support static content assets, products, categories, or free-form (HTML).

You can also create dynamic customer groups that target specific types of customers for targeted campaigns, micro-sites, and product lines. For example, you show a _Happy Birthday discount_ banner on the home page for logged in customers for their entire birthday month.

- If no customer groups are defined for a slot configuration, then slot configuration during rule evaluation is done as part of the Everyone group.
- If a slot configuration rule includes a customer group, the slot configuration is only valid for customers in that group.
- If a customer group is defined as part of the slot configuration rule, only customers of that group are included with other parts of the rule.

To implement this functionality, click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png) and specify settings in these locations:

- **Merchant Tools** | **Site** | **Online Marketing** | **Content Slots**
- **Merchant Tools** | **Site** | **Customers** | **Customer Groups**
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ed2adfa64b67bfc749eee3b3e39086917195a36d0f6ed38d57ef1712c755011e
title: Coexistence of Revenue Cloud with Sales Force Automation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_cloud_coexistence_sfa.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_cloud_coexistence_sfa.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5c4157461d2c4cfa5fb0fcd5ad3a822cbd9b3170c20737ec5b886f39a21bebdd
description: Revenue Cloud and Sales Force Automation can coexist in a Salesforce org that has both Revenue Cloud and Sales Force Automation provisioned and enabled.
products:
  - Revenue Cloud
release: "264"
---
# Coexistence of Revenue Cloud with Sales Force Automation

Revenue Cloud and Sales Force Automation can coexist in a Salesforce org that has both Revenue Cloud and Sales Force Automation provisioned and enabled.

Sales Force Automation quotes can be used in parallel, and existing Sales Force Automation quote features, as well as quote and opportunity sync, work as expected.

## Supported Revenue Cloud Features

When coexisting with Sales Force Automation, Revenue Cloud users can:

- Create quotes, orders, and contracts.
- Activate orders to create corresponding assets.
- Amend, renew, or cancel orders, and create corresponding assets.
- Use Sales Force Automation quotes, and update existing Sales Force Automation quotes, opportunities, and orders.

## Revenue Cloud Limitation

Revenue Cloud users can’t use Sales Force Automation quotes to add or update products by using Browse Catalog. An error appears stating that the quote is not a Revenue Cloud quote.

#### See Also

- [What Is Sales Force Automation Software, and Why Do You Need It?](https://www.salesforce.com/sales/sales-force-automation-software-sfa/)
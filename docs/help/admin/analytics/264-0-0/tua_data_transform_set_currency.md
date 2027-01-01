---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 42d593d7e52347023b893c02d34c709ff579271b094a30d51363b7a0e1359ead
title: Set a Currency for a Batch Data Transform
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_data_transform_set_currency.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_data_transform_set_currency.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 89904d0aa4a8acd186aace71204302f099c8a6afaf661b52668bd5c2705a0545
description: To use currency values in a data transform, set a currency. This setting converts data with multiple currencies to a single value. For example, if your data includes GBP and USD and you set the currency to USD, the GBP values convert to USD. If you don't set a currency, the data remains unchanged.
products:
  - Tableau Next
release: "264"
---
# Set a Currency for a Batch Data Transform

To use currency values in a data transform, set a currency. This setting converts data with multiple currencies to a single value. For example, if your data includes GBP and USD and you set the currency to USD, the GBP values convert to USD. If you don't set a currency, the data remains unchanged.

To set the currency for your transform:

1. In a batch data transform, click **More actions**, and then select **Settings**.
2. From the Select a currency dropdown menu, select a currency.
    
    The setting saves automatically. Data preview reflects the new currency setting.
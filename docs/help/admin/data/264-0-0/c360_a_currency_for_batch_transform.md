---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a4ef33b1be62c85603d7ff037187c6fda67b0a588ad015aee4265c68c968d429
title: Set a Currency for a Batch Data Transform
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_currency_for_batch_transform.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_currency_for_batch_transform.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9c09d708550bf052a642795a87580a9ebe9a87ca97f0d4c44075abfae6a7da4d
description: To use currency values in a data transform, set a currency. Otherwise, data remains unchanged. This setting converts data with multiple currencies to a single value. For example, if your data includes GBP and USD and you set the currency to USD, then GBP values automatically convert to USD for use in the transform.
products:
  - Data 360
release: "264"
---
# Set a Currency for a Batch Data Transform

To use currency values in a data transform, set a currency. Otherwise, data remains unchanged. This setting converts data with multiple currencies to a single value. For example, if your data includes GBP and USD and you set the currency to USD, then GBP values automatically convert to USD for use in the transform.

1. While you create or edit a batch data transform that has at least one input node, open **Settings** in the builder header.
2. Select a currency from the dropdown of possible currencies.
    
    Currency values from input nodes convert to the selected currency.
3. Click **Save**.
    
    Data preview reflects the new currency setting.
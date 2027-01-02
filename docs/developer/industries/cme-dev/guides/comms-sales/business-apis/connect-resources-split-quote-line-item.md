---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 12d12b9f25c98df22e233b097eedaedb3dc5c850f6aa95e06e8c6338ad9e79e1
title: Split Quote Line Item
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme-dev/guides/comms-sales/business-apis/connect-resources-split-quote-line-item.md
canonical_url: https://developer.salesforce.com/docs/industries/cme-dev/guide/connect-resources-split-quote-line-item.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 43de10102eb53327b2dc0115eb7eb3e18d9e659f07414485baa5e740b45e0ca5
products:
  - Industry Solutions
---

# Split Quote Line Item

Enable the splitting of a quote line item associated with a recipient group into multiple quote line items—one for each recipient within the group.

## Resource


```nolang
/connect/comms-sales/quote-line-item/QUOTE_LINE_ITEM_ID
```

Where `QUOTE_LINE_ITEM_ID` is a variable.

## Resource Example


```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/68.0/connect/comms-sales/quote-line-item/{quoteLineItemId}
```

Where, `YOUR_INSTANCE` and `{quoteLineItemId}` are variables.

## Available Version

64.0

## HTTP Methods

PATCH

## Request Body for PATCH

### JSON Example


```nolang

{
  "additionalParameters": {
       "key1": "value1"
  }
}
```

### Properties

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`additionalParameters`|Map\<String, String>|Field to accept any additional parameters|Optional|64.0|

## Response Body for PATCH

[Splitting Group Output](https://developer.salesforce.com/docs/industries/cme-dev/guide/connect-responses-splitting-group-output.md)


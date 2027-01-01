---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 68da10c84b7ad0ef9184b78b1b3f71cbfd41eef0556bedee3b75a166058cdf5f
title: JSENCODE
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/customize_functions_jsencode.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.customize_functions_jsencode.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c1325b2b8ae21e1dde4d1263e2dd3d8b13d63c793bb43d31339d8adbc80332a8
description: Encodes text and merge field values for use in JavaScript by inserting escape characters, such as a backslash (\), before unsafe JavaScript characters, such as the apostrophe (').
products:
  - Salesforce Platform
  - Security
release: "264"
---
# JSENCODE

Encodes text and merge field values for use in JavaScript by inserting escape characters, such as a backslash (\\), before unsafe JavaScript characters, such as the apostrophe (').

## Use

`{!JSENCODE(text)}` and replace text with the merge field or text string that contains the unsafe JavaScript characters.

## Tips

This function is only available in custom buttons and links, and in Visualforce.

![Merge Field Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_example.png)

Merge Field Example

If the merge field `foo__c` contains `<B>Enter the user's name<b>`, `{!JSENCODE(foo__c)}` results in: `\u003CB\u003EEnter the user\'s name\u003C\/b\u003E`
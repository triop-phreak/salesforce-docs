---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 525bc093c04ce9f02b5fe9a4d51dca0cb53959da825e12a2106d7f357d721a11
title: LEN
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/customize_functions_len.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.customize_functions_len.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aad8dcece94b87ed5e15c4d43e713f3398a468c2fc99dd7192e0d4a8697f2f63
description: Returns the number of characters in a specified text string.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# LEN

Returns the number of characters in a specified text string.

## Use

`LEN(text)` and replace text with the field or expression whose length you want returned.

![Formula Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_example.png)

Formula Example

```
LEN(PartNumber__c)
```

This formula returns the number of characters in a Product Code field.
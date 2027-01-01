---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a760a9a60e39fe30f1fd1bcaccea7bcf7359e727928f5b538c107604db8ee0a9
title: BR
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/customize_functions_br.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.customize_functions_br.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fea035677570a8483822cb1df0c8b953999029175c017650d43c8d8b17b1d021
description: Inserts a line break in a string of text.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# BR

Inserts a line break in a string of text.

## Use

`BR()`

## Tips

- Don't remove the parentheses after the function name.
- Keep the parentheses empty. They don't contain values.
- Remember to surround the BR() with concatenation operators: & or +.
- Avoid using this function in mail merge templates.
- This function isn't available in custom buttons and links, s-controls, or reports.

![Formula Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_example.png)

Formula Example

```
CASE(ShippingCountry, 
"USA", 
  ShippingStreet & BR() &
  ShippingCity & ", 
  " & ShippingState & " " & 
  ShippingPostalCode & BR() 
  & ShippingCountry, 
"France", 
  ShippingStreet & BR() & 
  ShippingPostalCode & " " & 
  ShippingCity & BR() & 
  ShippingCountry, "etc")
```

This formula field displays a formatted mailing address for a contact in standard format, including spaces and line breaks where appropriate depending on the country.
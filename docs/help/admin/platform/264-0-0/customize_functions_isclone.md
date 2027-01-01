---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0158d49d34266769bea609d87d67928e0efadd0d489f2a3ddf93fae4d325a11e
title: ISCLONE
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/customize_functions_isclone.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.customize_functions_isclone.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c4c20fc630cdbfe359c5a8feba29ae63ba17899c16075aa1220b45af6b846035
description: Checks if the record is a clone of another record and returns TRUE if one item is a clone. Otherwise, returns FALSE.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# ISCLONE

Checks if the record is a clone of another record and returns TRUE if one item is a clone. Otherwise, returns FALSE.

## Use

`ISCLONE()`

## Tips

- This function cannot be used with fields.
- Use the NOT function to reverse the return values of TRUE and FALSE.

![Validation Rule Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_example.png)

Validation Rule Example

Use `(ISCLONE()` to create a validation rule on an object and identify a record that’s a clone of another record.
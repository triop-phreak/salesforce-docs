---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1135f26246b27c6699c1fe21c2ce621ce32849ab9425d48193c38af79ef1e30f
title: Conversions That Don’t Generate Events
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/change-data-capture/guides/change-data-capture/cdc-field-conversion-no-events.md
canonical_url: https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-field-conversion-no-events.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 90ea8f404fa7692be048d6b4bc3dfc9b3f66283e2efd953dbecff348544dd922
products:
  - Salesforce Platform
---

# Conversions That Don’t Generate Events

No change or gap events are generated for custom field type conversions that preserve or truncate field data, and for conversions between Picklist and Text fields.

## Compatible Field Types with No Data Change

When converting a field type to another type that is compatible, field data is unchanged, and no event is generated. For example, these conversions are compatible.

-   Changing a Text Area, Email, Url, Phone, Autonumber, Number, Percent, or Currency field to a Text field
-   Changing a Text field to a Text Area, Text Area (Long), Email, Url, Phone, or Autonumber field

## Other Field Type Conversions

These field type conversions also don't generate events.

-   Changing a Picklist field to a Text field
-   Changing a Text field to a Picklist field
-   Conversions that result in truncated data because the target field type has a smaller size, such as changing a Text Area (Long) field to a Text, Text Area, Email, Url, or Phone field


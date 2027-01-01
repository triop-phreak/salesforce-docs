---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6fcbaf83b492cd6282ee7901fa7d0aa77efc1990bc7bdf21e4c4e9f3c1b27dbf
title: Dynamic Masking Types in Data 360
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_types_of_dynamic_data_masking.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_types_of_dynamic_data_masking.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c6c2dac0bb4c11bb70ed2d33f87da75f646c94bcb7f2ecf077ec1b2ac1a20bcd
description: Dynamic data masking policies protect sensitive data by changing or hiding values when you query them. This is done based on user information, roles, or policy rules, but it doesn't change the data itself.
products:
  - Data 360
release: "264"
---
# Dynamic Masking Types in Data 360

Dynamic data masking policies protect sensitive data by changing or hiding values when you query them. This is done based on user information, roles, or policy rules, but it doesn't change the data itself.

Here are some examples of masking types.

## Redaction

Replaces the data with X to completely hide the original content. Example: Redact the first three characters of email addresses.

![Example of data redaction where sensitive information, such as an email address or credit card number, is partially or fully masked using placeholder characters.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_a_redaction.png)

## Nullification

Replaces the actual value with null, making it invisible to the user. Example: Mask a customer’s email address so it appears as null for unauthorized users.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note Applying nullification to a boolean field sets its value to false by default.

![Example of data nullification where sensitive fields, such as phone numbers or email addresses, are replaced with blank or null values to hide the original content.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_a_nullification.png)

## Datetime and Numeric Rounding

Reduces the precision of numeric or date values while keeping the data generally useful. Example: Display only the year in a date field: 1/1/2022 instead of 11/15/2022.
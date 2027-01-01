---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f0342eada61b0a961a005cd3590571ed743c249ce36371a463b1fbce08344542
title: Custom Big Object Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/custom_bo_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.custom_bo_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4ecff9efb40941a3261c2d21cfbdf5d39a13ac6c8edd5e9afffdca765a388dd3
description: Custom fields store the data for your custom big object records.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Custom Big Object Fields

Custom fields store the data for your custom big object records.

## Custom Fields for Big Objects

Create custom fields to store information unique to your org. You can also create custom relationship fields to associate your big object with another object in Salesforce. Big objects support these field types:

- Lookup Relationship
- Date/Time
- Email
- Number
- Phone
- Text
- Text Area (Long)
- URL

To create an index for your big object, at least one custom field must be marked as required.

## Standard Fields for Big Objects

Currently, big objects don’t include standard fields.

#### See Also

- [Create a Custom Field](https://help.salesforce.com/s/articleView?id=platform.adding_fields.htm&release=264.0.0&type=5 "Capture your unique business data by storing it in custom fields. When you create a custom field, you configure where you want it to appear and optionally control security at the field level.")
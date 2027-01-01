---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5045920fc6b922e4e7da7a9ffd61f617b8f7d6aa5e7d448af334bcf8a9fc263d
title: Create a Custom Field
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/revenue_promotions_setup_create_channels_field.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.revenue_promotions_setup_create_channels_field.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 829c1a76b0db9bc8dee25fe81fc152cf333fd620ae34156ddb984cb6c9338528
description: On the Account object, create a custom field to store channels.
products:
  - Revenue Cloud
release: "264"
---
# Create a Custom Field

On the Account object, create a custom field to store channels.

On the Account object, [create a Lookup Relationship field](https://help.salesforce.com/s/articleView?id=platform.adding_fields.htm&type=5&language=en_US) to the Engagement Channel Type object.

- Field Label: Engagement Channel Type
- Field Name: Engagement\_Channel\_Type\_\_c
- Data Type: Lookup (Engagement Channel Type)
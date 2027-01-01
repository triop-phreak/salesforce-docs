---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3c2111fa96548657d9a95b46b33b684f28fd0dc7cc7371a9f422ac98bd05b9a1
title: Organization Unit Identifier
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_organization_unit_identifier.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_organization_unit_identifier.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 54c4cd85433e31904efccf311d6dc961b534422922e7c0e55f489ce6a653cae4
description: The Organization Unit Identifier is an optional field that allows you to specify business units in your Data 360 data.
products:
  - Data 360
release: "264"
---
# Organization Unit Identifier

The Organization Unit Identifier is an optional field that allows you to specify business units in your Data 360 data.

When set, the Organization Unit Identifier is used in the Data Lineage of a record. The Marketing Cloud Engagement connector has a notion of business units, so this field lets you consistently tag all your other data source objects with a business unit if desired. If your data isn’t business unit specific but want to configure this field, use a formula field to write a hardcoded string value and set that formula field to the Organization Unit Identifier.
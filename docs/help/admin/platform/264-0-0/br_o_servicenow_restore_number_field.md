---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 857cbe251b55f70950190894e1ea7d68d3608431d3c3ecd5c0be85b713004827
title: Restoring a ServiceNow Number Field's Original Number
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/br_o_servicenow_restore_number_field.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.br_o_servicenow_restore_number_field.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 001d934544d2970a46e93d4513ae6bdc1c05d1743ea11629c3446c2621220c2a
description: In ServiceNow, the value in the Number field is auto-generated. The value in this field can be manually changed.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Restoring a ServiceNow Number Field's Original Number

In ServiceNow, the value in the Number field is auto-generated. The value in this field can be manually changed.

Manually change the value of the Number field in System Definition in the Number Maintenance module.

Restore is able to save the Number field globally for all out-of-box and custom tables. With custom scoped application tables, the Number field is not restored for any record that previously existed. It is recommended to create a separate external ID field that the ServiceNow Number field can be mapped to.
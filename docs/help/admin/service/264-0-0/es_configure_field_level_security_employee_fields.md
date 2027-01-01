---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e55066cd807ffd6b42a954493c229e657dabb998d1f528e29ea2051de7c6cfb1
title: Configure Field-Level Security of Employee2 Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/es_configure_field_level_security_employee_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.es_configure_field_level_security_employee_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1ffef4fc40fec15f4e98c60c3ea6861971ce9a01471faa7c2abc5e8bcdce2126
description: Use Object Manager to set field-level security settings of the fields in the Employee2 object.
products:
  - Service Cloud
release: "264"
---
# Configure Field-Level Security of Employee2 Fields

Use Object Manager to set field-level security settings of the fields in the Employee2 object.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

To create employee records, service representatives use the Create Employee flow. To make these fields editable in the flow, set field-level security of the fields to Visible:

- Alternate Email
- Status End Date
- Employee Type
- Employment Type
- Internal Organization Unit

See [Set Field-Level Security for a Field on All Profiles](https://help.salesforce.com/s/articleView?id=platform.users_fields_fls.htm&type=5&language=en_US).
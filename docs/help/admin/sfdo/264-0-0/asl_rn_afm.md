---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e2dfddb08938403410442f8cc9cc617e3ff5db7bc905f72b530b727d282276f9
title: Set Up Accounting Field Mappings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/asl_rn_afm.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.asl_rn_afm.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e6694dc1a72323e923a9a7bac1968f954b126af73732d54bfd0a82ae032d1f34
description: Copy data from your source CRM objects' fields to custom fields on the Transaction Journal object, and choose whether to retain or update the copied value when your source data changes.
products:
  - Education
release: "264"
---
# Set Up Accounting Field Mappings

Copy data from your source CRM objects' fields to custom fields on the Transaction Journal object, and choose whether to retain or update the copied value when your source data changes.

**Where**: This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions where Accounting Subledger license is enabled, with Data Pipelines turned on and at least one active user with the Data Pipelines Base User permission assigned.

**Who**: Only Salesforce admins with the Manage Accounting Subledger permission set can access this feature.

**How**: Create and add custom fields to the Transaction Journal object and to its page layout. Map source fields to those custom fields by creating accounting field mappings on an accounting set. If you’re editing an existing accounting set, deactivate it first.

See Also:

- [_Salesforce Help_: Transaction Journal Fields in Accounting Subledger (can be outdated or unavailable during release preview)](https://help.salesforce.com/s/articleview?id=sfdo.asl_tj_fields.htm)
- [_Salesforce Help_: Accounting Field Mappings (can be outdated or unavailable during release preview)](https://help.salesforce.com/s/articleview?id=sfdo.asl_accounting_field_mappings.htm)
- [_Salesforce Help_: Create Accounting Field Mappings (can be outdated or unavailable during release preview)](https://help.salesforce.com/s/articleview?id=sfdo.asl_create_accounting_field_mappings.htm)
- [_Salesforce Help_: Manage Accounting Sets (can be outdated or unavailable during release preview)](https://help.salesforce.com/s/articleview?id=sfdo.asl_manage_accounting_sets.htm)
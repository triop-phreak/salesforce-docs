---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5bb61e51777517b5dd861becfd5458355fe1b1d87f5133d9397443b2321179da
title: End of Support for Wildcard Tenant Filter
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/account_manager_rn_end_support_wildcard_tenant_filter.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.account_manager_rn_end_support_wildcard_tenant_filter.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c80518c61af6ecc91142997212bee67546411c702a92e0608b33af9ad9087d10
description: "The Account Manager wildcard filter, realm_*, is no longer supported and is replaced with this set of filters:"
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# End of Support for Wildcard Tenant Filter

The Account Manager wildcard filter, realm\_\*, is no longer supported and is replaced with this set of filters:

- `realm_prod`
- `realm_stg`
- `realm_dev`
- `realm_sbx`

This change ensures that users or API Clients are assigned access only to the instances they need. After implementation, tenant filter assignments are changed. User access isn’t impacted.

Previously, Account Manager administrators used tenant filters to assign roles such as Business Manager User, Business Manager Administrator and the like. Roles were granted for selected instances only. Administrators selected the desired instance from the instance list in Account Manager. In some cases, a user or an API Client was assigned the wildcard tenant filter `realm_*`.
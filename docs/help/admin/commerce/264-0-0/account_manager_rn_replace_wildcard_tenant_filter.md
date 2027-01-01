---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c21f1d48a235f9fe3fa72554066027fe48fa4f85569c59dfb0071b64be055284
title: Replace Wildcard Tenant Filter
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/account_manager_rn_replace_wildcard_tenant_filter.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.account_manager_rn_replace_wildcard_tenant_filter.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e4c1f11f78b58421f1106f544efb5a8a696f7b402dafafb21a1878e93fb8267d
description: "Starting with the Account Manager 1.31.118 release, the wildcard filter, realm_*, isn’t supported and is replaced with this set of filters:"
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Replace Wildcard Tenant Filter

Starting with the Account Manager 1.31.118 release, the wildcard filter, realm\_\*, isn’t supported and is replaced with this set of filters:

- `realm_prod`
- `realm_stg`
- `realm_dev`
- `realm_sbx`

This change ensures that users or API Clients are assigned access only to the instances they need. After implementation, tenant filter assignments are changed. User access isn’t impacted.

Previously, Account Manager administrators used tenant filters to assign roles such as Business Manager User, Business Manager Administrator and the like. Roles were granted for selected instances only. Administrators selected the desired instance from the instance list in Account Manager. In some cases, a user or an API Client was assigned the wildcard tenant filter `realm_*`.
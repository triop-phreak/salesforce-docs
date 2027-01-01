---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 65140b9c203339e7e80232790a9dff206ba284c8498c6e63614a8f95bd22b4cf
title: Tenant-specific Rate Limiting for Account Manager OAuth Traffic
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/account_manager_rn_tenant_specific_rate_limit.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.account_manager_rn_tenant_specific_rate_limit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: adbfa4d0dd9257d4957ac3765ba3671a709566c11c93821dfb6abf7d518d5a17
description: Commerce Cloud Account Manager now enforces a new tenant-specific rate limit for OAuth traffic. OCAPI Shop and Data API calls can generate OAuth traffic on a POD. The New rate limit is enforced on a per minute basis. This change provides all B2C Commerce users on the same POD an equal share for OAuth traffic.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Tenant-specific Rate Limiting for Account Manager OAuth Traffic

Commerce Cloud Account Manager now enforces a new tenant-specific rate limit for OAuth traffic. OCAPI Shop and Data API calls can generate OAuth traffic on a POD. The New rate limit is enforced on a per minute basis. This change provides all B2C Commerce users on the same POD an equal share for OAuth traffic.
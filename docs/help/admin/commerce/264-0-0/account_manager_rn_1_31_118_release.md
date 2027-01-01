---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c943cf51e2b68ac2e6c8123041a694d5d9e63e80236f661e11524ddd4b509414
title: Account Manager 1.31.118
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/account_manager_rn_1_31_118_release.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.account_manager_rn_1_31_118_release.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 46562998addf48bcc694ed69c818c40a2786b345e70fb825a1d2e1eb1feacbc6
description: "The B2C Commerce Account Manager 1.31.118 is available on August 23, 2023. This release delivers:"
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Account Manager 1.31.118

The B2C Commerce Account Manager 1.31.118 is available on August 23, 2023. This release delivers:

- Security Fixes
- Bug Fixes
- Infrastructure Updates

- **[End of Support for Wildcard Tenant Filter](https://help.salesforce.com/s/articleView?id=commerce.account_manager_rn_end_support_wildcard_tenant_filter.htm&release=264.0.0&type=5)**  
    The Account Manager wildcard filter, realm\_\*, is no longer supported and is replaced with this set of filters:
- **[Tenant-specific Rate Limiting for Account Manager OAuth Traffic](https://help.salesforce.com/s/articleView?id=commerce.account_manager_rn_tenant_specific_rate_limit.htm&release=264.0.0&type=5)**  
    Commerce Cloud Account Manager now enforces a new tenant-specific rate limit for OAuth traffic. OCAPI Shop and Data API calls can generate OAuth traffic on a POD. The New rate limit is enforced on a per minute basis. This change provides all B2C Commerce users on the same POD an equal share for OAuth traffic.
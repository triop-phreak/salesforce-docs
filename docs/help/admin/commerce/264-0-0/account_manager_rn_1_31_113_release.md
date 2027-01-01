---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7a17db10fbb225d17e960d1f11dccfea40e56047e70d4ed1daba1dc3771d0ba3
title: Account Manager 1.31.113
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/account_manager_rn_1_31_113_release.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.account_manager_rn_1_31_113_release.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 966e757e27820782f33963d9d68446afbb80b54a2410710406904a13c4e60678
description: "The B2C Commerce Account Manager 1.31.113 is available on May 3, 2023. This release delivers:"
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Account Manager 1.31.113

The B2C Commerce Account Manager 1.31.113 is available on May 3, 2023. This release delivers:

- Security Fixes
- Bug Fixes
- Infrastructure Updates

- **[Tenant specific Rate Limiting for Account Manager Remote Procedure Call (RPC) Traffic](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_account_manager_remote_procedure_call.htm&release=264.0.0&type=5)**  
    Commerce Cloud Account Manager now enforces a new tenant specific rate limit for RPC traffic. OCAPI Shop and Data API calls generate RPC traffic on a POD. The New rate limit is enforced on a per minute basis. This provides all B2C Commerce users on the same POD an equal share for RPC traffic.
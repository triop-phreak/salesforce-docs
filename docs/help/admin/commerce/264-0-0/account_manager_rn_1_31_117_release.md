---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: deeb1e5ae9d0276c396bb1c4a272278b861333c63e734b234577a148aa4b7df4
title: Account Manager 1.31.117
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/account_manager_rn_1_31_117_release.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.account_manager_rn_1_31_117_release.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0ea6193ca060e78083a613303d6628486564b8a7bcb3b06a0a1870139bf26dd8
description: "The B2C Commerce Account Manager 1.31.117 is available on July 26, 2023. This release delivers:"
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Account Manager 1.31.117

The B2C Commerce Account Manager 1.31.117 is available on July 26, 2023. This release delivers:

- Security Fixes
- Bug Fixes
- Infrastructure Updates

- **[Auto Disable Inactive Users](https://help.salesforce.com/s/articleView?id=commerce.account_manager_rn_auto_disable_inactive_users_release.htm&release=264.0.0&type=5)**  
    Compliance with PCI DSS 8.1.4 requires that Account Manager user accounts are disabled when their accounts are inactive for 90 days. To support compliance with PCI DSS 8.1.4, Account Manager administrators can now set the number of inactive days before an account is disabled. When the setting is enabled, users with inactive accounts receive an email notification 10 days and 1 day before their account is deactivated. To keep an account active, users can log in to any Commerce Cloud application. To enable the setting, in Account Manager > Organization details, activate or deactivate the setting. The setting is disabled by default.
- **[New Account Manager Password Requirements for API Client](https://help.salesforce.com/s/articleView?id=commerce.account_manager_rn_new_account_manager_password_req_api_client.htm&release=264.0.0&type=5)**  
    For stronger passwords and better security, new password requirements are now enforced for Account Manager API Clients.
- **[Replace Wildcard Tenant Filter](https://help.salesforce.com/s/articleView?id=commerce.account_manager_rn_replace_wildcard_tenant_filter.htm&release=264.0.0&type=5)**  
    Starting with the Account Manager 1.31.118 release, the wildcard filter, realm\_\*, isn’t supported and is replaced with this set of filters:
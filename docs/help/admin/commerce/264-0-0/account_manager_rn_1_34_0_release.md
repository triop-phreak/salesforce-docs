---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0a60c93554c0f9522e0b4537236e52d9fb51e6543e9a6c8f5444d81f3f4f5625
title: Account Manager 1.34.0
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/account_manager_rn_1_34_0_release.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.account_manager_rn_1_34_0_release.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0e26523cc45c4bd494f9aa3f983c21bce95df80631b9f19e2ebbc6a7ce85d608
description: "The B2C Commerce Account Manager 1.34.0 is available on March 6, 2024. This release delivers:"
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Account Manager 1.34.0

The B2C Commerce Account Manager 1.34.0 is available on March 6, 2024. This release delivers:

- Security Fixes
- Bug Fixes
- Infrastructure Updates

- **[Log in to Account Manager with SSO](https://help.salesforce.com/s/articleView?id=commerce.account_manager_rn_login_page_for_sso.htm&release=264.0.0&type=5)**  
    The Account Manager login screen now supports Single Sign-On (SSO). This enhancement simplifies the login process for new users. To link their account with Account Manager and get auto-provisioned in Account Manager, new users, who connect to Commerce Cloud with SSO, click **Link for Single Sign-on**. This setup requires that Just-in-time user provisioning is enabled.
- **[Security Update for the Audit History Logs](https://help.salesforce.com/s/articleView?id=commerce.account_manager_audit_history_logs_security_updates.htm&release=264.0.0&type=5)**  
    Starting with the 1.34.0 release, the full name and full email address for active audit history users are masked from administrators. Masking occurs when the active user isn’t part of the organization and they’re active in Audit History for a User, Organization, or API Client sessions. Masking is also used when organization users view their audit history on the start page. The mask improves security compliance.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1a9454432219a20b9cfa2e658f63ae32d81e8d9a904f8511142a7f954e9abae2
title: Account Manager 1.31.120
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/account_manager_rn_1_31_120_release.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.account_manager_rn_1_31_120_release.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 06b53df1b5dfa009e81357401409f48901c7559f475a1c1767e9a982e0f5c900
description: "The B2C Commerce Account Manager 1.31.120 is available on September 21, 2023. This release delivers:"
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Account Manager 1.31.120

The B2C Commerce Account Manager 1.31.120 is available on September 21, 2023. This release delivers:

- Security Fixes
- Bug Fixes
- Infrastructure Updates

- **[Email Notification of Changes to Inactive User Settings](https://help.salesforce.com/s/articleView?id=commerce.account_manager_email_notificatin_for_changes_to_inactive_user.htm&release=264.0.0&type=5)**  
    As part of the Auto Disable Inactive Users feature, an email notification is sent to users when the Inactive User settings are activated or deactivated. An email is also sent when the Days Before Deletion settings are changed on the organization detail page. The email is sent to the email address entered in the Contact Users field on the organization detail page.
- **[Enable Read Only Account Manager Access](https://help.salesforce.com/s/articleView?id=commerce.account_manager_enable_read_only_account_manager_access.htm&release=264.0.0&type=5)**  
    The Read Only Account Administrator role is now available in Account Manager. The role provides users read-only access to view details about their organization, API clients, and users. The role doesn’t include permissions to make updates. The new role is useful for auditors who want to confirm compliance with their company policies. High-privilege roles such as Account Administrator or API Administrator override the new role.
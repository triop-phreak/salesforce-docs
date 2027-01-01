---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f6e9d3c3af8be61a485dd32a191edd2b1b859cbfa38f8a458f4f27b6ef146e85
title: Swap Master Administrator Accounts in Own Government Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/platform_o_fedramp_guidance_swap_admin_accounts.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.platform_o_fedramp_guidance_swap_admin_accounts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 67b7a0fa19f7731809063e610e7716608fe03a31d48bac06f7e17679e4de58f1
description: Sometimes it's necessary for the Master Administrator to transfer the Master Admin role to another administrator.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Swap Master Administrator Accounts in Own Government Cloud

Sometimes it's necessary for the Master Administrator to transfer the Master Admin role to another administrator.

To transfer the Master Administrator role from the current Master Administrator (A) to another Administrator (B) in an environment set up with single sign-on (SSO), follow these steps.

1. As the current Master Administrator (A):
    1. On the Security page, turn off SSO by selecting **Change to Password**. Your SSO settings are retained and will be reimplemented in Step 3.
    2. Sign out.
    3. On the Sign In page, click **Forgot password?**. Follow the steps to create a password.
    4. Sign in with the new password.
    5. Click **Replace Master Admin**, and select Administrator (B) as the new Master Administrator.
    6. Enter the Master Administrator (A) password.
2. As the designated Administrator (B):
    1. On the Sign In page, click **Forgot password?**. Follow the steps to create a password.
    2. Sign in with the new password.
    3. Verify that the Master Administrator role has been transferred.
3. As the new Master Administrator (B):
    1. Assign Administrator (A) to a business unit to give the Administrator access to the services contained in the business unit.
    2. On the Security page, turn on SSO again by selecting **Change to Single Sign-On (SSO)**. The screen re-populates with the retained SSO settings.
    3. Save your changes.
    4. Sign out.
    5. Verify that you can sign in using the SSO link.
4. As the previous Master Administrator (A):
    1. Sign out.
    2. Verify that you can sign in using the SSO link and that you are assigned to the correct business unit.

#### See Also

- [Users Management](https://help.salesforce.com/s/articleView?id=platform.platform_o_users_management.htm&release=264.0.0&type=5 "Use Users Management feature to add and manage users, enable or disable Multi-Factor Authentication (MFA), and manage user roles and permissions. The Master Admin has specific capabilities, such as enabling, disabling, and resetting MFA for users.")
- [Swap Master Admin Accounts](https://help.salesforce.com/s/articleView?id=platform.platform_o_swap_master_admin.htm&release=264.0.0&type=5 "Sometimes the current Master Admin transfers the Master Admin role to another Administrator on the system.")
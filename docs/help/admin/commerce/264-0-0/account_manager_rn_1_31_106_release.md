---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5d45ac9ed8a30d15927316f98a3d8fa3e7b94c3dca7d55088f87b7654da1409e
title: Account Manager 1.31.108
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/account_manager_rn_1_31_106_release.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.account_manager_rn_1_31_106_release.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 40119f6fffe2aeafa162b21b390ebeb938e9619120a0aed81e56f5e3b1c4dd29
description: "The B2C Commerce Account Manager 1.31.108 is available on February 8, 2023. This release delivers:"
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Account Manager 1.31.108

The B2C Commerce Account Manager 1.31.108 is available on February 8, 2023. This release delivers:

- Security Fixes
- Bug Fixes
- New Error Message
- Preventing Org Invites to Deleted Users
- New Last Log In Date

- **[New Multi-Factor Authentication Error Message](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_am_error_message_je.htm&release=264.0.0&type=5)**  
    During multi-factor authentication (MFA), when a user tries to Log in with an insecure Device, Account Manager displays the following prescriptive error message: Your log in request can't be completed. Set PIN, pattern or passcode to secure your mobile device and try again.
- **[Use the Last Log In Date to Track User Activity](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_am_last_login_dates_je.htm&release=264.0.0&type=5)**  
    The Account Manager User Detail page now displays the user's last log in date. Admins can use this date to track user activity and identify inactive users.
- **[New Account Manager Password Requirements](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_am_password_requirements_je.htm&release=264.0.0&type=5)**  
    For stronger passwords and better security, The password requirements for Account Manager are changing.
- **[Updated Cipher Suite](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_updated_cipher_suite_je.htm&release=264.0.0&type=5)**  
    To increase security Account Manager now supports the following cipher suites:
- **[Prevent Org Invitations to Deleted Users](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_am_prevent_invites_je.htm&release=264.0.0&type=5)**  
    You can no longer add deleted users to an organization. Attempts to add a deleted user returns the following error message: Only enabled users can be invited into an organization.
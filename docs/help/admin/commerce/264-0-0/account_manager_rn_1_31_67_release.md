---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2a46eb09ab69a8b07302cd3c5351d25ca474cd793b358d341add2c959c4545f5
title: Account Manager 1.31.67
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/account_manager_rn_1_31_67_release.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.account_manager_rn_1_31_67_release.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: df829ad0023fe5b04c55b1dedc61310f31f1e18fb776c726097f00ef3f2ba78d
description: The B2C Commerce Account Manager 1.31.67 release.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Account Manager 1.31.67

The B2C Commerce Account Manager 1.31.67 release.

- **[Secure Your Organization By Removing Shared Users With Escalated Privileges](https://help.salesforce.com/s/articleView?id=commerce.account_manager_rn_1_31_67_w9348446_permission_escalation_lb.htm&release=264.0.0&type=5)**  
    To prevent privilege escalation, partner accounts in your organization who received administration privileges in another organization are now automatically removed from your organization. Previously, these users would receive admin privileges in your organization. Whenever a partner account receives admin privileges in another organization, any assigned security contacts in your organization receive an email notifying them of the event and whether the user was removed.
- **[Change Logs Show Executing User's Email Address](https://help.salesforce.com/s/articleView?id=commerce.account_manager_rn_1_31_67_w9496660_change_log_user_email_lb.htm&release=264.0.0&type=5)**  
    The change log now display the executing user's email address. Change logs can be found on the user detail page, API client detail page, organization detail page, and account information page.
- **[Trusted Location for Multi-Factor Authentication Is Now Supported](https://help.salesforce.com/s/articleView?id=commerce.account_manager_rn_1_31_67_w9501525_trusted_location_mfa_lb.htm&release=264.0.0&type=5)**  
    All users can now use the Trusted Location feature when using the Salesforce Authenticator for multi-factor authentication.
- **[Passwords Can Only Be Changed Through Self-Service](https://help.salesforce.com/s/articleView?id=commerce.account_manager_rn_1_31_67_w9502313_passwords_changed_self_service_lb.htm&release=264.0.0&type=5)**  
    Passwords can only be changed by a user, through the self-service feature. Administrators can continue to initiate user password resets through the API, but they can't update the password.
- **[New Accounts That Remain Inactive Are Purged After 90 days](https://help.salesforce.com/s/articleView?id=commerce.account_manager_rn_1_31_67_w9596425_inactive_user_purge_lb.htm&release=264.0.0&type=5)**  
    New accounts that remain in the status Waiting for Activation for over 90 days are automatically purged. A job runs once a day remove these accounts.
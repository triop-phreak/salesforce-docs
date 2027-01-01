---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 20d0d004e3cc26e3d24b39d19281e95281a2cd94feb0105b44d05d404be765aa
title: Configure Login Settings for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_login_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_login_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 59ec6a507c08bf46939d5ecc13e62f2d88be0fd760d9dc325beba02f856a9816
description: Configure user password restrictions and login lockout policies. All possible values comply with the Payment Card Industry Data Security Standard (PCI DSS). To comply with PCI DSS, Business Manager logs users out after 15 minutes of inactivity. You can't change this timeout value.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Configure Login Settings for B2C Commerce

Configure user password restrictions and login lockout policies. All possible values comply with the Payment Card Industry Data Security Standard (PCI DSS). To comply with PCI DSS, Business Manager logs users out after 15 minutes of inactivity. You can't change this timeout value.

As part of Unified Authentication, Account Manager manages all the password policies. See [Edit an Organization in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_edit_organization.htm&language=en_US&type=5) for details.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=cc.b2c_what_product.htm&release=264.0.0&type=5 "Salesforce Commerce includes the B2B Commerce and B2C Commerce products. It’s important to know which product you’re using so that you can access the correct documentation and resources.")

1. In Business Manager, open the App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Administration**.
2. Go to **Global Preferences** | **Security**.
3. On the **User Authentication** tab, configure how many times a user can enter an incorrect login before B2C Commerce locks the account. Also configure how long the account stays locked. The maximum and default values are both six.
    
    By default, B2C Commerce locks the user out for 30 minutes. If you select **Forever**, the account remains locked.
4. Set how many days pass before B2C Commerce requires a user to change the password. The default is 90 days.
5. Set the number of days before B2C Commerce deactivates an unused account. The default is 90 days.
    
    Seven days before deactivation, B2C Commerce sends the user an email that instructs them to log in to their account to avoid deactivation. B2C Commerce sends the user a second email one day before deactivation.
    
    If you select less than 10 days of inactivity, B2C Commerce sends the first email three days before deactivation instead of seven.
6. Specify whether users answer a security question to change their password.
7. For **Enforce Password History**, specify how many passwords from a user's password history B2C Commerce remembers.
    
    B2C Commerce checks each new password against this history to make sure that the user creates a unique password. The default is to remember four passwords.
    
    B2C Commerce saves password history even if you don't set this value.
8. Configure the character requirement settings for passwords.
9. Click **Apply**.

#### See Also

- [Configure Access Settings for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_ip_address_settings.htm&release=264.0.0&type=5 "Limit access based on IP addresses. If you don't provide an allowlist or blocklist, these settings have no effect.")
- [Customer Lists Preferences for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_customer_lists_preferences.htm&release=264.0.0&type=5 "Control how your storefront responds when a customer fails a login attempt. Lock an account after a specified number of failed attempts to prevent brute-force attempts to crack the customer's password.")
- [Add a System Use Notification Message in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_configure_system_use_notification_message_settings.htm&release=264.0.0&type=5 "Create a system use notification message that shows when your users log in. Require users to acknowledge this message before they continue to log in.")
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d1ce52cb94706b997e0c9f29c8391b762078531918389f0930f9f4fc7635acee
title: Add a System Use Notification Message in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_configure_system_use_notification_message_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_configure_system_use_notification_message_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fb973b024d4d3f978bb826368d40bb3dba0703b6fc1653f516ded2822454510e
description: Create a system use notification message that shows when your users log in. Require users to acknowledge this message before they continue to log in.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Add a System Use Notification Message in B2C Commerce

Create a system use notification message that shows when your users log in. Require users to acknowledge this message before they continue to log in.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=cc.b2c_what_product.htm&release=264.0.0&type=5 "Salesforce Commerce includes the B2B Commerce and B2C Commerce products. It’s important to know which product you’re using so that you can access the correct documentation and resources.")

1. In Business Manager, open the App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Administration**.
2. Go to **Global Preferences** | **Security**.
3. In the **Miscellaneous** tab, select **Enable System Use Notification Message**.
4. Select the language that you want to use for the message.
    
    Specify one message for each supported locale. Users select a locale to see the message for that locale.
5. Enter the notification message.
    
    The message communicates your organization's terms of use.
6. To require users to acknowledge the message before logging in, select **Enforce Acknowledgement**.
7. Click **Apply**.

#### See Also

- [Configure Login Settings for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_login_settings.htm&release=264.0.0&type=5 "Configure user password restrictions and login lockout policies. All possible values comply with the Payment Card Industry Data Security Standard (PCI DSS). To comply with PCI DSS, Business Manager logs users out after 15 minutes of inactivity. You can't change this timeout value.")
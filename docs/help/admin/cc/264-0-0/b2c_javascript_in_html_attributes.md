---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6c079b1fdec8a50fe3b4b0e58ad53857f22838cb5d7fb6b0b0e28cdda03ff67e
title: JavaScript and Objects in HTML Attributes for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_javascript_in_html_attributes.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_javascript_in_html_attributes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7c7d343aaae36ea485f2c4a73b4da15ab69206256954d27f60f72fb4373d6aa3
description: For security reasons, only Business Manager users with strong authentication, such as multi-factor authentication through Account Manager, can include JavaScript and embedded objects in the HTML attributes of a database object. Embedded objects use iframe, object, applet, or embed tags.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# JavaScript and Objects in HTML Attributes for B2C Commerce

For security reasons, only Business Manager users with strong authentication, such as multi-factor authentication through Account Manager, can include JavaScript and embedded objects in the HTML attributes of a database object. Embedded objects use `iframe`, `object`, `applet`, or `embed` tags.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=cc.b2c_what_product.htm&release=264.0.0&type=5 "Salesforce Commerce includes the B2B Commerce and B2C Commerce products. It’s important to know which product you’re using so that you can access the correct documentation and resources.")

A Business Manager user with strong authentication can temporarily let users without strong authentication include JavaScript and embed objects in HTML attributes. In the App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), select **Administration**. Then go to **Global Preferences** | **JavaScript and Objects in Attributes**, and click **Enable**. For 1 hour, users without strong authentication can include JavaScript and embed objects in HTML attributes.

To authenticate users who use multi-factor authentication with Account Manager, turn on Unified Authentication with Account Manager in Business Manager at **Administration** | **Global Preferences** | **Security**. Then, in Account Manager, assign the user's account to a role that requires multi-factor authentication.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_important.png)

Important Separate from the issue of JavaScript and embedded objects in HTML attributes, Salesforce strongly recommends that you implement multi-factor authentication for all Business Manager users.

#### See Also

- [Configure Login Settings for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_login_settings.htm&release=264.0.0&type=5 "Configure user password restrictions and login lockout policies. All possible values comply with the Payment Card Industry Data Security Standard (PCI DSS). To comply with PCI DSS, Business Manager logs users out after 15 minutes of inactivity. You can't change this timeout value.")
- [Roles and Permissions in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_roles_and_permissions.htm&release=264.0.0&type=5 "We recommend limiting access to modules to only users who use the module. To restrict and grant access to modules, use roles and permissions. When you configure roles and permissions properly, a user who logs in to B2C Commerce sees only the modules that their job requires. This approach eliminates confusion and increases security.")
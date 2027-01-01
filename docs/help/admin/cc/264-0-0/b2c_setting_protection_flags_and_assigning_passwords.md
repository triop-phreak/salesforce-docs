---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: da2350cf19f7df99d0c0938884462774749c8abaec8f4c54ea5b55ba4e7a2c4e
title: Protect Your Storefront with a Password
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_setting_protection_flags_and_assigning_passwords.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_setting_protection_flags_and_assigning_passwords.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c29fab9970e908004045adadc22159379f2a66f6ef3fdc88d63f4a001bbb7fc8
description: By default, a new B2C Commerce site has no password protection. To protect the site, set the protection flag and assign a password.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Protect Your Storefront with a Password

By default, a new B2C Commerce site has no password protection. To protect the site, set the protection flag and assign a password.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=cc.b2c_what_product.htm&release=264.0.0&type=5 "Salesforce Commerce includes the B2B Commerce and B2C Commerce products. It’s important to know which product you’re using so that you can access the correct documentation and resources.")

1. Open the App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Administration** | **Sites** | **Manage Sites** | **site** | **Site Status**.
2. On the **Site Status** tab, set **Site Status** to **Online (Protected)**.
3. Select **Access using shared password**.
4. In **Password**, enter a password.
    
    Specify a password that meets these requirements:
    
    - Non-empty string
    - Characters a-z, A-Z, 0-9, and the special characters underscore (\_), equal sign (=), hyphen (-), slash (/), plus sign (+), and dollar sign ($)
    - No minimum or maximum length
    - The password never expires
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)
        
        Note If the flag isn't set, the password field can be empty.
    
    Storefront apps that enforce mappings between email addresses and usernames require login attributes that support any character that is valid in an email address. Usernames and customer logins can include these special characters:
    
    ``#!&$%*+/?=^`~}|{``
    
    With these characters, you can use all supported email address formats as usernames and customer logins.
5. Click **Apply**.
6. Click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Administration** | **Sites** | **Manage Sites** | **site** | **Cache**.
    
    To enforce protection on your B2C Commerce site, invalidate the static content cache. Otherwise, unprotected content that was delivered is valid until it expires. If you change the password, invalidate the static content cache to enforce the new password.
7. On the **Cache** tab, set **Instance Type** to your instance type.
8. Click the top **Invalidate** button in the Cache Invalidation section.
    
    If you click the second invalidate button, only the pipeline page cache clears, and unprotected content continues to be delivered.

#### See Also

- [Configuring Storefront Sites for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_configuring_storefront_sites.htm&release=264.0.0&type=5 "New sites require some level of access control. Many sites use a single shared password for all users. Using a Business Manager login with the functional permission provides higher security and better access control, especially when passwords change frequently or employees leave a company.")
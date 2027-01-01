---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dc311b9b5bb30648a20e6f60208a8b9738c4988c65336bcdf373cf1a3124eddb
title: Mark a Site as Live in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_marking_a_site_as_live.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_marking_a_site_as_live.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cb59a9047be7f697281636d51d4150cde48932bd04be4a5106e38818041170e6
description: Mark new sites as live after Salesforce Customer Support turns on the option.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Mark a Site as Live in B2C Commerce

Mark new sites as live after Salesforce Customer Support turns on the option.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=cc.b2c_what_product.htm&release=264.0.0&type=5 "Salesforce Commerce includes the B2B Commerce and B2C Commerce products. It’s important to know which product you’re using so that you can access the correct documentation and resources.")

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note After you mark a site as Live, you can't change it back to Preview status.

For more information about disabling a live site, see [Disable a Site in Business Manager](https://developer.salesforce.com/docs/commerce/b2c-commerce/guide/b2c-managing-sites-for-dev.html#disable-a-site-in-business-manager).

1. In Business Manager, click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Administration** | **Sites** | **Manage Sites**.
2. Click the site name.
3. Click the **Site Status** tab.
4. Select **Online** in the **Select the Site Status** dropdown.
5. Select **Yes**.
6. Enter the case number to confirm that you’ve followed the B2C Commerce Go-Live checklist and previously opened a Support case.
    
    For more information, see [Open a Go Live Ticket](https://help.salesforce.com/s/articleView?id=000391578&type=1&language=en_US).
7. Click **Apply**.

#### See Also

- [Configuring Storefront Sites for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_configuring_storefront_sites.htm&release=264.0.0&type=5 "New sites require some level of access control. Many sites use a single shared password for all users. Using a Business Manager login with the functional permission provides higher security and better access control, especially when passwords change frequently or employees leave a company.")
- [Protect Your Storefront with a Password](https://help.salesforce.com/s/articleView?id=cc.b2c_setting_protection_flags_and_assigning_passwords.htm&release=264.0.0&type=5 "By default, a new B2C Commerce site has no password protection. To protect the site, set the protection flag and assign a password.")
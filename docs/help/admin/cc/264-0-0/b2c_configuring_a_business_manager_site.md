---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 026e608d7de4d11f256d3e46a9fedff6805bf86ec306599d8d245c02fceb4d55
title: Configuring the Business Manager Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_configuring_a_business_manager_site.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_configuring_a_business_manager_site.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f037237e00e01a0ff22d21536e5330e37c2a289af38ef8182cf92e5b90231d25
description: Configure the Business Manager site for your B2C Commerce instance.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Configuring the Business Manager Site

Configure the Business Manager site for your B2C Commerce instance.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=cc.b2c_what_product.htm&release=264.0.0&type=5 "Salesforce Commerce includes the B2B Commerce and B2C Commerce products. It’s important to know which product you’re using so that you can access the correct documentation and resources.")

1. In Business Manager, click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Administration** | **Sites** | **Manage Sites**.
    
    Use the sort buttons to sort your sites. Sites appear in this order throughout the Business Manager user interface.
2. On the Storefront Sites page, in the Business Manager Site section, click **Business Manager**.
3. On the Settings tab, specify the cartridges and the cartridge path used by your site.
    
    See [Registering Your Cartridge](https://developer.salesforce.com/docs/commerce/b2c-commerce/guide/b2c-cartridges.html#register-a-cartridge).
    
    The HTTP/HTTPS section is no longer recommended. Manage additional Business Manager hostnames on the Hostnames tab. Setting a different hostname here can make some Business Manager modules unreachable.
4. Click the **Cache** tab.
    
    See [Configure Page Cache](https://developer.salesforce.com/docs/commerce/b2c-commerce/guide/b2c-content-cache.html#cache-configuration).
5. Click the **Hostnames** tab.
    
    The Allowed Hostnames list shows the hostnames that are allowed for Business Manager. The list automatically includes Salesforce-provided hostnames and configured hostname aliases. You can add up to 10 additional hostnames.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)
    
    Note Setting the HTTPS hostname for the Business Manager site causes multiple features to work only with that hostname.
    
    1. Enter a new hostname.
    2. Click **Apply**.

#### See Also

- [Configuring Storefront Sites for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_configuring_storefront_sites.htm&release=264.0.0&type=5 "New sites require some level of access control. Many sites use a single shared password for all users. Using a Business Manager login with the functional permission provides higher security and better access control, especially when passwords change frequently or employees leave a company.")
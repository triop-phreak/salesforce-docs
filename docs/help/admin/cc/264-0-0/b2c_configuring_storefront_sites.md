---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c25d42419b070f5f1a9cc4762bedb8c8ac1838e8d585c704f7e0f956ca8b2cd2
title: Configuring Storefront Sites for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_configuring_storefront_sites.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_configuring_storefront_sites.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2112563b3c387b0764e523668244be28a8498d162f50e788178dd3c57b25c5dd
description: New sites require some level of access control. Many sites use a single shared password for all users. Using a Business Manager login with the functional permission provides higher security and better access control, especially when passwords change frequently or employees leave a company.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Configuring Storefront Sites for B2C Commerce

New sites require some level of access control. Many sites use a single shared password for all users. Using a Business Manager login with the functional permission provides higher security and better access control, especially when passwords change frequently or employees leave a company.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=cc.b2c_what_product.htm&release=264.0.0&type=5 "Salesforce Commerce includes the B2B Commerce and B2C Commerce products. It’s important to know which product you’re using so that you can access the correct documentation and resources.")

For services that require access to the protected site, we also strongly recommend a Business Manager login. If the password expiration cycle is problematic, the shared password option provides low-maintenance access control.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note You can use the shared password for some users by setting the generic password. The shared password doesn't turn off the protection that Business Manager user logins provide.

1. In Business Manager, click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Administration** | **Sites** | **Manage Sites**.
    
    Use the sort buttons to sort your sites. Sites appear in this order throughout the Business Manager user interface.
2. To manage an individual site, click it in the Storefront Sites table.
3. On the **General** tab, configure the time zone, a customer list, the brand, and the billing entity.
    
    See [Site Time Zone](https://help.salesforce.com/s/articleView?id=cc.b2c_site_time_zone.htm&release=264.0.0&type=5 "Set the time zone for site-specific user interactions and tasks. Site-specific time zones affect any functionality defined with time periods, such as promotions.") and [Site Brand and Billing Entity](https://help.salesforce.com/s/articleView?id=cc.b2c_site_brand_and_billing_entity.htm&release=264.0.0&type=5 "Use the site brand and billing entity in Business Manager to analyze gross merchandise value (GMV) reports.").
    
    The ID is read only. The default currency and taxation type are read only for most users.
4. Click the **Settings** tab.
    
    Specify the cartridges and the cartridge path used by your site.
    
    See [Registering Your Cartridge](https://developer.salesforce.com/docs/commerce/b2c-commerce/guide/b2c-cartridges.html#register-a-cartridge).
    
    The HTTP/HTTPS section is no longer recommended. To configure HTTP/HTTPS hostnames, use the site aliases configuration (SEO/Aliases Configuration). The values in this section apply only if the aliases configuration defines no hostnames, and they exist only to support the previous configuration style.
5. **Optional:** If the **Session Timeout** field appears on the **Settings** tab, change the session timeout setting. The default is 30 minutes.
    1. In the Session Timeout field, enter a value from 15 to 120 minutes.
6. Click the **Cache** tab.
    
    See [Configure the Static Content Cache](https://developer.salesforce.com/docs/commerce/b2c-commerce/guide/b2c-content-cache.html#cache-configuration).
7. Click the **Site Status** tab.
    
    Storefront password protection typically protects non-production storefronts, such as storefronts that aren't live yet or that run on a different instance type, like staging or development.
    
    When you configure access, you can give everyone on the team a single username and password. For greater security, use Business Manager passwords. If a member leaves the team, you can delete their credentials instead of redistributing a new set of credentials across the team.
    
    1. For **Site Status**, select **Maintenance**, **Online (Protected)**, or **Online**.
    2. When you select **Online (Protected)**, select one or more of these options:
        
        - Only users with the functional permission 'Access\_Protected\_Storefront': Only Business Manager users with the required functional permission _Access\_Protected\_Storefront_ can log in to the storefront. The storefront verifies that the credentials match a Business Manager user.
        - Shared Password: Enter the username and password. All team members of the client staff or third-party teams who are eligible to access the storefront share this credential set.
    
    To set a shared password and invalidate the static cache, see [Protect Your Storefront with a Password](https://help.salesforce.com/s/articleView?id=cc.b2c_setting_protection_flags_and_assigning_passwords.htm&release=264.0.0&type=5 "By default, a new B2C Commerce site has no password protection. To protect the site, set the protection flag and assign a password.").

#### See Also

- [Configure Storefront URL Preferences](https://help.salesforce.com/s/articleView?id=cc.b2c_configuring_storefront_url_preferences.htm&release=264.0.0&type=5 "Enable your SEO URL rules for a B2C Commerce site.")
- [Protect Your Storefront with a Password](https://help.salesforce.com/s/articleView?id=cc.b2c_setting_protection_flags_and_assigning_passwords.htm&release=264.0.0&type=5 "By default, a new B2C Commerce site has no password protection. To protect the site, set the protection flag and assign a password.")
- [Mark a Site as Live in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_marking_a_site_as_live.htm&release=264.0.0&type=5 "Mark new sites as live after Salesforce Customer Support turns on the option.")
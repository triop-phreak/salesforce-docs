---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0dbd206ab35110886f371561d22c9f77729c5f2dd313cb965306703d93730e42
title: Configure Site Locales for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_configuring_site_locales.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_configuring_site_locales.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 389629002b20b1293a6167d6c868b56bdc9341aea84edb55f8890c6f3a31ee13
description: Salesforce B2C Commerce is structured as an organization containing one or more sites (storefronts). Define locale settings in Business Manager for these two entities, first at the organization level and then at the site level.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Configure Site Locales for B2C Commerce

Salesforce B2C Commerce is structured as an organization containing one or more sites (storefronts). Define locale settings in Business Manager for these two entities, first at the organization level and then at the site level.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=cc.b2c_what_product.htm&release=264.0.0&type=5 "Salesforce Commerce includes the B2B Commerce and B2C Commerce products. It’s important to know which product you’re using so that you can access the correct documentation and resources.")

Other areas where you can assign locales:

- Business Manager users and user information
- Taxation jurisdiction and rates
- URLs and sitemaps
- Products and content
- System objects

1. Configure organization settings (Do this step first).
2. To add currencies to your site, select **Merchant Tools** | **site** | **site** | **Site Preferences** | **Currencies**.
    1. Add the currency.
    2. Click **Add**.
3. To configure locales for your site, click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **site** | **Site Preferences** | **Site Locales**.
    1. Identify which active locales are allowed in storefront requests of a particular site.
    2. If a locale isn't included in the storefront request, mark one locale as the default to use.
    3. Select the locale that you added, **fr\_NL**.
4. To add custom site preferences, such as those in the SiteGenesis app, click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **site** | **Site Preferences** | **Site Custom Preferences**.
    1. Configure the default country code.
    2. Configure the store lookup unit, either kilometers (km) or miles (mi).
5. To configure the date format for site locales, click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Administration** | **Global Preferences** | **Global Locales**.
    
    1. Select the Regional Setting.
    2. (Available with release 24.2) Modify the date setting to match the date format for the local or regional context.
    
    The setting also determines the first day of the week returned by the Script API method `dw.util.Calendar.getFirstDayOfWeek()`.

#### See Also

- [Configure Organization Locales for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_configuring_organization_locales.htm&release=264.0.0&type=5 "Set locale settings for both your overall organization and the org’s storefronts.")
- [Change the User Interface Locale for Business Manager](https://help.salesforce.com/s/articleView?id=cc.b2c_business_manager_locale.htm&release=264.0.0&type=5 "The Business Manager user interface for B2C Commerce supports multiple languages.")
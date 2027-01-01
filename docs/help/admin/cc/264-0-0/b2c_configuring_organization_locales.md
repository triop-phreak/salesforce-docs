---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a11d9b6634d24cb13aeaf4985e509cd21afd7652229f42a714bb459c89c890b9
title: Configure Organization Locales for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_configuring_organization_locales.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_configuring_organization_locales.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 42f42386ea26fcf06f32bffb0824c0a6c75319e7ca710a00ec453bea5b124a46
description: Set locale settings for both your overall organization and the org’s storefronts.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Configure Organization Locales for B2C Commerce

Set locale settings for both your overall organization and the org’s storefronts.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=cc.b2c_what_product.htm&release=264.0.0&type=5 "Salesforce Commerce includes the B2B Commerce and B2C Commerce products. It’s important to know which product you’re using so that you can access the correct documentation and resources.")

Only activated locales appear as options in Business Manager. Add data locales and transfer, add, delete, and update regional settings by using the site's import and export. After you configure organization locales, configure site locales. You can't delete the default locale.

1. To assign the organization's default UI and data languages, see [Define Your Organization Profile](https://help.salesforce.com/s/articleView?id=cc.b2c_organization_profile.htm&release=264.0.0&type=5 "Before adding users to B2C Commerce, define your organization at the highest level, including setting the Default UI Language and Default Data Language for Business Manager. Storefront languages are set through site locales.").
2. To add or delete the locales available in the instance, go to **Global Preferences** | **Global Locales**.
    
    The en, de, and es language-specific locales relate to their respective country-locales (such as en\_US and en\_GB) via a language code (en). You can add or delete locales and edit their regional settings. You can also select them as the default or allowed locale for a site or as the preferred locale for a Business Manager user. Regional settings configured in the default locale apply to Business Manager.
    
    1. Click a Locale ID.
    2. On the General tab, select the fallback locale. Business Manager uses the fallback when the assigned locale isn't available. You can't delete a locale that serves as the fallback for another locale.
    3. On the Regional Settings and Regional Formatting Symbols tabs, define settings for numbers and symbols.
3. To add locales, go to **Global Preferences** | **Global Locales**.
    
    By default, the country locale (for example, en\_US) inherits data from its language locale (en), and the language locale (en) inherits from the locale default. Configure locale inheritance.
    
    1. Click **New**.
    2. On the New Locale page, enter a **Language Code** and **Country Code**. For example, to add the French locale for the Netherlands, enter fr and NL. The locale code is `fr_NL`.
    3. Click **Apply**.
    4. Click **<<Back to List**. Because you added this locale to B2C Commerce, the name appears as _French (Netherlands)_.
4. To transfer, add, delete, and update locales and their regional settings, see [Site Import/Export in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_site_import_export.htm&release=264.0.0&type=5 "The site.xsd schema file describes the structure of data that is exported from an instance to a zip file, or imported from a .zip file. The site.xsd file describes all site-related data and global, non-site-related data (that is, organization-level data, such as shipping methods).").

#### See Also

- [Configure Site Locales for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_configuring_site_locales.htm&release=264.0.0&type=5 "Salesforce B2C Commerce is structured as an organization containing one or more sites (storefronts). Define locale settings in Business Manager for these two entities, first at the organization level and then at the site level.")
- [Define Your Organization Profile](https://help.salesforce.com/s/articleView?id=cc.b2c_organization_profile.htm&release=264.0.0&type=5 "Before adding users to B2C Commerce, define your organization at the highest level, including setting the Default UI Language and Default Data Language for Business Manager. Storefront languages are set through site locales.")
- [Change the User Interface Locale for Business Manager](https://help.salesforce.com/s/articleView?id=cc.b2c_business_manager_locale.htm&release=264.0.0&type=5 "The Business Manager user interface for B2C Commerce supports multiple languages.")
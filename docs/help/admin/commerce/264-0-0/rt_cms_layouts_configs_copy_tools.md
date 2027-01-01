---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e24d150177191b613421484a040ee024953cbadcd0a517c0e3652ce1ba207230
title: Copy Tools
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_layouts_configs_copy_tools.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_configs_copy_tools.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1313d29dbeeaa8287aa7a16a2011da164a8f45b6430cd96a2f586f8962a4706f
description: Migrate App Configs, Layouts, and Field Mappings across environments and locales with the Point of Sale Copy Tools. Export from your current merchant/locale and import seamlessly to any other, but avoid using between single-language and multilanguage accounts to prevent bugs and unintended side effects.
products:
  - Commerce
release: "264"
---
# Copy Tools

Migrate App Configs, Layouts, and Field Mappings across environments and locales with the Point of Sale Copy Tools. Export from your current merchant/locale and import seamlessly to any other, but avoid using between single-language and multilanguage accounts to prevent bugs and unintended side effects.

The Copy Tools feature allows artifacts, i.e., App Configs, Layouts, and Field Mappings to migrate across different environments and different regions/locale combinations of merchant accounts.

This feature also works as an export and import feature. What this means is that you can export from your source destinations with the source being the current merchant/locale you're logged in as. Then, you can simply import the source to any environment, region, and locale.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_important.png)

Important It isn't recommended to use this feature between a merchant account configured for one language and one configured for multilanguage. Such use may cause bugs and unintended side effects.

- **[Copy Point of Sale Artifacts](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_configs_copy_artifacts.htm&release=264.0.0&type=5)**  
    Efficiently copy Point of Sale artifacts between environments using the CMS Copy Tools. Export and import artifacts with ease, ensuring seamless content management and deployment.
- **[Copy Tool Features](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_configs_copy_features.htm&release=264.0.0&type=5)**  
    The Point of Sale Copy Tools offer robust import and export capabilities, enabling users to efficiently manage and duplicate a wide range of artifacts. Users can easily create accurate copies, streamlining their workflow and ensuring consistency across projects.
- **[Compare Point of Sale Artifacts](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_configs_copy_compare.htm&release=264.0.0&type=5)**  
    Diff Tools help you quickly identify configuration discrepancies between environments, ensuring accurate artifact imports and streamlined debugging processes. By pinpointing differences, you can verify the integrity of your deployments and resolve issues more efficiently.
- **[Copy Multilanguage artifacts](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_configs_copy_multilanguage.htm&release=264.0.0&type=5)**  
    Multilanguage support allows users to import app configs, email templates, layouts, and reason codes in different languages, enhancing global brand consistency. Other artifacts default to the primary language, ensuring seamless integration.
- **[Copy Tools Use Case Scenarios](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_configs_copy_use_cases.htm&release=264.0.0&type=5)**  
    Use the Point of Sale Copy Tools to reset app configurations and restore settings in your test environment. Import bundles with multi-language support to update app configs and layouts, while field mappings are imported in the default language.
- **[Copy Tools Known Issues & Restrictions](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_configs_copy_issues.htm&release=264.0.0&type=5)**  
    Point of Sale Copy Tools operate on a user-specific basis, e.g., any Product Bundles you create are only visible to you. Other users are unable to view or access these Product Bundles generated when using Copy Tools.
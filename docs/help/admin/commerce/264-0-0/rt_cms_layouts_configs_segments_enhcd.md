---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8c47c4f220c5efd050ae95ce0925f4dc24087c8925ce1721fc42c26d711c4531
title: Enhanced Method for App Config Segmentation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_layouts_configs_segments_enhcd.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_configs_segments_enhcd.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 563405016c61462cd476dd21fd5d071396c180d3d0d6a48c2e56cabe1067be27
description: "This approach is recommended, especially for new and onboarding merchants. It allows you to segment app configs for Point of Sale based on three criteria: Device Type (iPad vs. iPhone), Personnel (based on role or individual associate), and Location (based on store group or store)."
products:
  - Commerce
release: "264"
---
# Enhanced Method for App Config Segmentation

This approach is recommended, especially for new and onboarding merchants. It allows you to segment app configs for Point of Sale based on three criteria: Device Type (iPad vs. iPhone), Personnel (based on role or individual associate), and Location (based on store group or store).

- **[Enable the Enhanced Method for App Config Segmentation](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_configs_segments_enhcd_enable.htm&release=264.0.0&type=5)**  
    Enable Point of Sale App Config Segmentation to customize app configurations for different user groups, enhancing personalization and control. By toggling specific settings in the CMS, you can disable role-level or associate-level defaults and enable layout groups, ensuring a more tailored user experience.
- **[Create an App Config for the Enhanced Method for App Config Segmentation](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_configs_segments_enhcd_create.htm&release=264.0.0&type=5)**  
    Create a Point of Sale app configuration in CMS to customize your app's look and feel with logos, fonts, and other settings. iOS users can leverage a variety of native, license-free fonts by typing the name directly.
- **[Segment App Configs for the Enhanced Method for App Config Segmentation](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_configs_segments_enhcd_segment.htm&release=264.0.0&type=5)**  
    Set segmentation preferences for Point of Sale app configs to tailor the user experience. If Modern POS is selected as the app config type, set preferences at the associate and manager levels.
- **[Set an App Config Token using the Enhanced Method for App Config Segment](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_configs_segments_enhcd_set_token.htm&release=264.0.0&type=5)**  
    Configure your POS application by setting a unique token to access specific configurations.
- **[POS App Flow for the Enhanced Method for App Config Segmentation](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_configs_segments_enhcd_pos_flow.htm&release=264.0.0&type=5)**  
    After a reset, users can retrieve a specific Point of Sale App Config using a token or opt for the default configuration. Token retrieval takes precedence only if the register and associate are not targeted by any app config segmentation rules, ensuring a tailored user experience. Once logged in, the app config name is visible on the cart screen, providing transparency and control.
- **[Rules of Precedence for the Enhanced Method for App Config Segmentation](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_configs_segments_enhcd_rules.htm&release=264.0.0&type=5)**  
    When defining segmentation rules for app configs in Point of Sale, prioritize specificity and granularity to resolve conflicts. Clear precedence ensures that registers or associates are targeted accurately, enhancing app functionality and user experience.
- **[Enhanced Method for App Config Segmentation](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_configs_segments_enhcd.htm&release=264.0.0&type=5)**  
    This approach is recommended, especially for new and onboarding merchants. It allows you to segment app configs for Point of Sale based on three criteria: Device Type (iPad vs. iPhone), Personnel (based on role or individual associate), and Location (based on store group or store).
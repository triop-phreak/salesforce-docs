---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0437024491e8f965836116184261fa7924d9c011430bf6187b8cc480342b28b9
title: Copy Tools Use Case Scenarios
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_layouts_configs_copy_use_cases.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_configs_copy_use_cases.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 31d4435c821d0cb4cfde3757410e88e2f0fd4d35a84f3cb5b7082190369156e6
description: Use the Point of Sale Copy Tools to reset app configurations and restore settings in your test environment. Import bundles with multi-language support to update app configs and layouts, while field mappings are imported in the default language.
products:
  - Commerce
release: "264"
---
# Copy Tools Use Case Scenarios

Use the Point of Sale Copy Tools to reset app configurations and restore settings in your test environment. Import bundles with multi-language support to update app configs and layouts, while field mappings are imported in the default language.

## Resetting Settings

The Copy Tools is a handy feature that primarily works to migrate artifacts across different environments, regions, and locales. However, another important use case of this feature is restoring your settings back to normal. Let's say you've broken an app config by accidentally making changes to your test environment. By using the Copy Tools, you can import to restore everything back to normal.

## Importing Bundles with Multi-Language

If you've created an exported bundle that includes app configs, layouts, and field mappings. When you import the bundle in a different language using the language picker, the app configs and the layouts will be imported in the specified language. However, since field mappings do not have multi-language capability, field mappings will be imported in the default language.
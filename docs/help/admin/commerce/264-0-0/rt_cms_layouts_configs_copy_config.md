---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: efc3f04c31daa209f11da314219197c339b9b30001888b688cdcb8bc3c82d141
title: Copy an App Config
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_layouts_configs_copy_config.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_configs_copy_config.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7cd55a5908519213bd3b6161fc847657a127e8c552c7efc5ab7808fc409e28d3
description: Copy a Point of Sale app config to create a new version while maintaining the same layout references, ensuring that any layout changes affect both configs. This method streamlines app configuration management and reduces redundancy.
products:
  - Commerce
release: "264"
---
# Copy an App Config

Copy a Point of Sale app config to create a new version while maintaining the same layout references, ensuring that any layout changes affect both configs. This method streamlines app configuration management and reduces redundancy.

Understanding Layout References

App configs can and frequently do point to the same layout. Let's say you copy a production app config. The copied config still points to the production home layout. So changes to this layout are visible in both configs. Be careful.

## Copy and Create

Create a copy of an existing app config

1. In CMS, go to **Apps** | **All**.
2. Hover over a config and click the Copy icon

## Overwrite

Import all of the settings from one app config into another app config.

This feature allows you to import all of the settings from another app (i.e., mobile config) into the current app. After saving, all of the settings in your current app will be overwritten.

1. In CMS, go to **Apps** | **All** | **your app config**.
2. Hover over the config and click **EDIT.**
3. Click **IMPORT**.
4. Select an app config from the dropdown.
5. Click **IMPORT**.
6. Click **SAVE**.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_important.png)

Important This method does not create a copy of layouts rather, it copies layout references.
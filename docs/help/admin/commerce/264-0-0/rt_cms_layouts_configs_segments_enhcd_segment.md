---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0db74afa8dfce2406f1497d9c2c6bbebc2ad1bff0aa47abc5ae4601734eb083e
title: Segment App Configs for the Enhanced Method for App Config Segmentation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_layouts_configs_segments_enhcd_segment.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_configs_segments_enhcd_segment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 71561391670e802d49e76c1dbcae5435ec46b45bdadb6aefbc53705572c852ef
description: Set segmentation preferences for Point of Sale app configs to tailor the user experience. If Modern POS is selected as the app config type, set preferences at the associate and manager levels.
products:
  - Commerce
release: "264"
---
# Segment App Configs for the Enhanced Method for App Config Segmentation

Set segmentation preferences for Point of Sale app configs to tailor the user experience. If Modern POS is selected as the app config type, set preferences at the associate and manager levels.

1. Enable **Is Default** to set this app config as the default before associate login. Default app configs are marked with a blue Default label underneath them.
    
    If this is the first app config, the flag will be enabled by default and noneditable as long as there’s only one app config.
2. Select the device type for Device Type Segmentation (iPhone, iPad, or both).
3. For Personnel Segmentation, select the personnel type:
    1. Role: Multiselect dropdown to specify applicable roles
    2. Store Associate: Multiselect dropdown to specify applicable users
    3. All: This app config will be available to all personnel
4. For Location Segmentation, select the location type:
    1. Store Group: Enter the store group ID
    2. Store: Select the store ID
    3. All: This app config will be available to all locations
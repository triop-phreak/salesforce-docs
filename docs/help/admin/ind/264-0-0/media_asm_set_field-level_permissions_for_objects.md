---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aeedc7f4db7340686639aab09e117a2fb5d75e173fdfdece4218533f56a95df9
title: Set Field-Level Permissions for Advertising Sales Management Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_set_field-level_permissions_for_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_set_field-level_permissions_for_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 468ec0d1c26c52d0563b2c39bba1d9d8b71250b6b43b460ccf426b3279d37d4e
description: Ensure that you've set field-level permissions for the Requested Splits, Max Duration, and Skippable fields in the Ad Quote Line object.
products:
  - Media
release: "264"
---
# Set Field-Level Permissions for Advertising Sales Management Objects

Ensure that you've set field-level permissions for the Requested Splits, Max Duration, and Skippable fields in the Ad Quote Line object.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

1. Go to **Settings** and click **Setup**.
2. In Quick Find, search for an select **Profiles**.
3. Click the System Administrator profile.
4. Click **Edit**.
5. Under Field-Level Security, click **Ad Quote Line**.
6. Click **Edit**.
7. Select the checkboxes to provide Read and Edit access for the following fields.
    
    - Requested Splits
    - Max Duration
    - Skippable
8. Click **Save**.
9. Similarly, set the Field-Level Security permissions for the following fields.
    
    | Entity Name | Field |
    | --- | --- |
    | Ad Server Account | Type |
    | Ad Server User | Type |
    | Ad Space Creative Size Type | Appearance Order |
    | Ad Space Creative Size Type | Appearance Parent ID |
    | Ad Space Creative Size Type | Is Auto Select Companion |
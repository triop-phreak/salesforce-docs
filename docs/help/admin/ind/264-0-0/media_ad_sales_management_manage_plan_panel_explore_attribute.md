---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ba61ade841649d2ad864683cbb4cc375c88ac54364a3f49bac89993160fb0d48
title: Attribute Tab of Line Item Configuration Panel
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_manage_plan_panel_explore_attribute.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_manage_plan_panel_explore_attribute.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f989d34d00d9b6b46c1387c814f4b1b1f98fa4dd126783f0b40efbb8d0b56384
description: On the Attribute tab, media planners can view the preset attributes and configure the attributes that are available for media planners to set for an ad placement.
products:
  - Media
release: "264"
---
# Attribute Tab of Line Item Configuration Panel

On the Attribute tab, media planners can view the preset attributes and configure the attributes that are available for media planners to set for an ad placement.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud - Advanced</td></tr></tbody></table>

## Behavior of Attributes

Ad sales admins can configure various types of attributes for the ad products and services in the publisher's portfolio. When configuring attributes, ad sales admin can decide how attributes behave on media plans. The ad sales admin can decide whether media planners can:

The ad sales admin can configure attributes in different ways to decide whether media planners can:

- Edit the value of the attributes or whether the attributes are read-only
- Enter a value, select a value, or turn on an attribute

Apart from attribute configuration, ad sales admins can also design attribute rules in Standard Configurator. Based on an ad placement's related product or product classification, rules can:

- Set values for attributes
- Set default value for attributes
- Hide attributes or attribute values
- Set or hide attributes and attribute values based dependent attribute selections
    
    For example, when the Size attribute for a digital banner is set to 160X600 pixels, the Is Collapsable attribute is automatically deselected and locked to make sure media planners can't change it.
- Display validation messages

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)

Note Attribute rules designed and activated by the ad sales admin in Standard Configurator work only when Product Validation is turned on. The toggle helps media planners select only attributes and attribute values that are valid and relevant for ad placements and ensures that attribute configurations across placements and media plans are consistent.

On the Attribute tab, attributes are grouped by the attribute category that the attributes belong to. The attributes that are displayed for an ad placement or a service is decided by the product classification that was used to create the ad product or service. The attributes associated with the product classification are displayed on the tab.

The ad sales admin can configure price impacting attributes. So, the media planners can see a change in the price of ad placements based on the value that they select for attributes.

If a media planner isn't able to find an attribute that they want to set for an ad placement or for multiple ad placements in a media plan, they can ask the ad sales admin to verify their attribute or attribute rule configuration. See [Create Attributes for Ad Products and Services](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_configure_ad_placement_products_create_attributes.htm&release=264.0.0&type=5 "Add the attributes that help uniquely identify the various variants of the same ad product. For example, a pre-roll video can have an attribute that distinguishes pre-roll videos that can be skipped. Another attribute for skyscrapers can indicate whether the skyscraper can be collapsed by viewers. Attributes also help decide the price of ad products in media plans.") and [Design Attribute Rules for Ad Products and Services with Standard Configuration](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_configure_ad_placement_products_rules.htm&release=264.0.0&type=5 "Add product configuration rules that automatically decide which attributes and attribute values are eligible for ad products and services. You can design attribute rules in the Standard Configurator for simple products, bundled products, and product classifications. When a media planner and sales reps configure attributes for ad placements in media plans, the attribute rules automatically display only the revelant attributes and attribute values.").

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_example.png)

Example The ad sales admin at Gotham Media has configured an attribute for video ad placements where media planners must choose whether the video ad placements are skippable and an attribute for services such as production changes where media planners must select whether a senior designer is required for the production work. Here's how both attributes appear on the Attribute tab.

![Video attribute](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/ad_sales_management/media_plan_attribute_tab_video.png) ![Attribute attribute](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/ad_sales_management/media_plan_attribute_tab.png)
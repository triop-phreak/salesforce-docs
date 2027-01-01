---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: afad62119f5875d04b0080c364a20c7e07f3c2080468b8710866d84261ef606d
title: Create Attributes for Ad Products and Services
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_configure_ad_placement_products_create_attributes.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_configure_ad_placement_products_create_attributes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 95726856f924f4aa136a97ac38d5ddcb33675d2e1ce0ccb1af47c8f8d8871e44
description: Add the attributes that help uniquely identify the various variants of the same ad product. For example, a pre-roll video can have an attribute that distinguishes pre-roll videos that can be skipped. Another attribute for skyscrapers can indicate whether the skyscraper can be collapsed by viewers. Attributes also help decide the price of ad products in media plans.
products:
  - Media
release: "264"
---
# Create Attributes for Ad Products and Services

Add the attributes that help uniquely identify the various variants of the same ad product. For example, a pre-roll video can have an attribute that distinguishes pre-roll videos that can be skipped. Another attribute for skyscrapers can indicate whether the skyscraper can be collapsed by viewers. Attributes also help decide the price of ad products in media plans.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud - Advanced</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d49018e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d49018e62 ">To create attributes:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d49018e62 ">Product Catalog Management Designer permission set</td>

          </tr>
        </tbody>
      </table>

Before you create attributes for your company's ad products and services, ensure that you have created logical groupings for the attributes. Attribute categories that you create help media planners and sales reps easily find and edit attributes of ad placements in media plans.

1. Create product attributes.
    
    For video or audio based ads, a commonly used attribute is to indicate whether the ad can be skipped by the customer.
    
    See [Create Product Attributes in Revenue Cloud](https://help.salesforce.com/s/articleView?id=ind.product_catalog_dyn_create_attributes.htm&language=en_US).
2. Add values for picklist type attributes.
    
    For video or audio based ads, the Language attribute can have the language options as the picklist values.
    
    See [Create Picklists for Attributes in Revenue Cloud](https://help.salesforce.com/s/articleView?id=ind.product_catalog_dyn_create_picklists.htm&language=en_US).
3. Group attributes into logical categories.
    
    For banners, a Display Setting category can contain attributes such as collapsible and persistent.
    
    See [Create Attribute Categories in Revenue Cloud](https://help.salesforce.com/s/articleView?id=ind.product_catalog_dyn_create_attribute_categories.htm&language=en_US) and [Assign Attributes to Attribute Categories in Revenue Cloud](https://help.salesforce.com/s/articleView?id=ind.product_catalog_assign_attributes_to_attribute_categories.htm&language=en_US).
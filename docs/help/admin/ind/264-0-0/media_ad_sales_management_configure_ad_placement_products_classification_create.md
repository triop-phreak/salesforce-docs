---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 341f4c63eff7db0073de596f611ee13d7923272638d999332102d12e222cce50
title: Create Reusable Ad Product and Service Templates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_configure_ad_placement_products_classification_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_configure_ad_placement_products_classification_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2a9bd7c8094ccfe129b17305bee4f8d619b9e92b092b0300802018178b52c5fe
description: Create product classifications to design reusable ad product and service templates. These templates include a set of attributes that are inherited by the ad products and services created from them.
products:
  - Media
release: "264"
---
# Create Reusable Ad Product and Service Templates

Create product classifications to design reusable ad product and service templates. These templates include a set of attributes that are inherited by the ad products and services created from them.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud - Advanced</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d96467e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d96467e62 ">To create product classifications:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d96467e62 ">Product Catalog Management Designer permission set</td>

          </tr>
        </tbody>
      </table>

Media planners and sales reps can decide the goals of an ad placement in a media plan. The goal configuration options that are available in a media plan depend on various factors, including the product classification that an ad product is created using. To ensure that media planners and sales reps can add the goals for an ad placement in a media plan, add these product classifications:

- Display
- Video
- Audio

To ensure that media plans have a seamless and clutter-free experience while configuring services such as production changes in a media plan, ensure that the product classification of services is named as Digital Non Media.

1. Create a product classification.
    
    You can create a product classification for the different ad product categories such as Display, Video, and Digital Non Media.
    
    See [Create a Product Classification](https://help.salesforce.com/s/articleView?id=ind.product_catalog_create_a_product_classification.htm&language=en_US).
2. Assign common attribute to product classification.
    
    You can add attributes such as Skippable to the product classification for the Video category ad products.
    
    See [Assign Attributes to a Product Classification](https://help.salesforce.com/s/articleView?id=ind.product_catalog_assign_attributes_to_a_product_classification.htm&language=en_US).

## Edit Product Classification Attributes

Before you edit the attributes for a product classification, understand how your choices impact the way in which media planners and sales reps can use the attributes in media plans:

 
| Business Requirement | Configuration |
| --- | --- |
| Media planners and sales reps must specify an attribute value while configuring ad placements in a media plan. | Select Is Required for the attribute the product classification attribute. |
| Media planners and sales reps can't specify an attribute value while configuring ad placements in a media plan. | Select Is Read Only in the product classification attribute. |
| Media planners and sales reps can't view the attribute while configuring ad placements in a media plan. | Select Is Hidden in the product classification attribute. |
| The price of an ad product changes based on an attribute value | Select Is Price Impacting in the product classification attribute |

To learn about the what each of the fields in a product attribute mean, see [Working with Product Attribute Fields](https://help.salesforce.com/s/articleView?id=ind.product_catalog_attribute_fields.htm&language=en_US).

1. Update product classification attributes based what media planners can view and edit.
    
    See [Edit Product Classification Attributes](https://help.salesforce.com/s/articleView?id=ind.product_catalog_edit_product_classification_attributes.htm&language=en_US).
2. For picklist type attributes, select the picklist values that media planners and sales reps can select for their media plans.
    
    In the attribute that represent a video ad product's run time, you can exclude picklist values that represent run times that are no longer offers to customers such as 120 seconds.
    
    See [Include or Exclude Picklist Values in a Product Classification Attribute](https://help.salesforce.com/s/articleView?id=ind.product_catalog_include_or_exclude_picklist_values_in_a_product_classification_attribute.htm&language=en_US).
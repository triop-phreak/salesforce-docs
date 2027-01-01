---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8f9d33a208b248c165447efc887f7007922e5cfede90f10a4f5e4d209e25c3de
title: Get Your Org Ready for Product Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_product_management_get_your_org_ready.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_product_management_get_your_org_ready.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c420a0c9257b89796222c4e7e65a7655ddc405dd83911adfd21027905e79d2d9
description: Help product management admins and users quickly search for available products, check territory assignments, and view specific marketing tips to sell the products effectively. Configure all types of products that your company markets, sells, and discusses, including brands, therapeutic areas, and indications.
products:
  - Life Sciences
release: "264"
---
# Get Your Org Ready for Product Management

Help product management admins and users quickly search for available products, check territory assignments, and view specific marketing tips to sell the products effectively. Configure all types of products that your company markets, sells, and discusses, including brands, therapeutic areas, and indications.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

Review the prerequisites for setting up Product Management in your org.

- Make sure you [enable territory settings and create territory records](https://help.salesforce.com/s/articleView?id=ind.lsc_customer_engagement_get_org_ready.htm&release=264.0.0&type=5 "Complete tasks before you install the Life Sciences Cloud for Customer Engagement managed package in your org. The package installation process fails when you don’t complete these prerequisite tasks.").
- Verify that these [trigger handlers are active](https://help.salesforce.com/s/articleView?id=ind.lsc_trigger_handler_administration.htm&release=264.0.0&type=5 "View and activate trigger handlers in the Life Sciences Customer Engagement Admin Console.").
    - LifeSciMarketableProductMetadataHandler: Creates or updates the Product Metadata field in the Life Science Marketable Product records.
    - ProductGuidanceDeactivationHandler: Deletes the Product Guidance Share record when the related Product Guidance record is deactivated.
    - ProductTerrDtlAvailabilityHandler: Deletes the Product Guidance Share record when the related Product Territory Detailed Availability record is deactivated or deleted.
    - ProductTerritoryAvailabilityExclHandler: Deletes the Product Guidance Share record when a territory is excluded from the product-territory alignment.
- Enable offline access to Product data by [creating object metadata cache configurations](https://help.salesforce.com/s/articleView?id=ind.lsc_mobile_app_setup_create_object_metadata_cache_configuration.htm&release=264.0.0&type=5 "The Life Sciences Cloud Mobile app doesn’t automatically load all Salesforce objects and related data. Configure the object metadata cache to define which objects the mobile app stores locally and whether data syncs one-way or two-way between your Salesforce org and the mobile app. This configuration makes sure your sales reps have access to the data they need in the mobile app.") of type Data for these objects.
    - Product2: A subset of products that are physical/tangible and can be sampled, ordered, or used as promotional items.
    - Life Science Marketable Product: Stores all products that your organization markets, sells or just talks about. This includes branded products (for example, a specific drug or device) and non-branded scientific areas (for example, indication, therapeutic area).
    - Product Guidance: Stores product key messages and objectives.
    - Product Territory Availability: Stores information about which products are available for which territories.
    - Product Territory Detailed Availability: Internal object for processing the product-territory alignment data.
    - Life Science Product Account Restriction: Stores information about which products are restricted for which accounts.
- By default, the sharing setting for the Life Science Marketable Product object is Public Read Only. We recommend that you configure sharing settings that suit your organization's unique requirements.

- **[Set Up Product Record Types](https://help.salesforce.com/s/articleView?id=ind.lsc_product_management_product_record_types.htm&release=264.0.0&type=5)**  
    Life Sciences organizations develop a diverse range of products that include sellable and non-sellable products. You can classify both sellable and non-sellable products into markets, brands, products, therapeutic areas, brand indications, and indications. You can also categorize sellable or physical products into order items, promotional items, and samples. To keep track of all types of sellable or physical products, classify and organize them with record types in the Product2 object.
- **[Map Product Record Types to Product Specification Types](https://help.salesforce.com/s/articleView?id=ind.lsc_product_management_map_record_types.htm&release=264.0.0&type=5)**  
    Create product specification record types to align each product record type with the related product specification type, and in turn with the related workflow in Life Sciences. Life Sciences includes the Sample Product, Promotional Item, and Order Item product specification record types.
- **[Select the Product Hierarchy Display Type](https://help.salesforce.com/s/articleView?id=ind.lsc_product_management_select_product_hierarchy_display_type.htm&release=264.0.0&type=5)**  
    Depending on the size of your product hierarchy, choose to view the list of products in its entirety or in parts. Choose to show all the products at one go or show 500 records at a time.
- **[Show Additional Product Information in the Hierarchy View](https://help.salesforce.com/s/articleView?id=ind.lsc_product_management_display_additional_info_product_hierarchy.htm&release=264.0.0&type=5)**  
    Help users to get more context about the products when they work in the hierarchy view. Select standard or custom fields to show in the hierarchy view.
- **[Products and Product Types](https://help.salesforce.com/s/articleView?id=ind.lsc_product_management_learn_about_products_types.htm&release=264.0.0&type=5)**  
    Before you set up products in your org, learn about the different types of products, their hierarchy and groupings, and how they all fit together.
- **[Configure Products and Product Types](https://help.salesforce.com/s/articleView?id=ind.lsc_product_management_configure_products_product_types.htm&release=264.0.0&type=5)**  
    Help users to use the Product Hierarchy and the Product Territory Alignment settings by defining products and product types.

#### See Also

- [Get Your Org Ready for the Customer Engagement Managed Package](https://help.salesforce.com/s/articleView?id=ind.lsc_customer_engagement_get_org_ready.htm&release=264.0.0&type=5 "Complete tasks before you install the Life Sciences Cloud for Customer Engagement managed package in your org. The package installation process fails when you don’t complete these prerequisite tasks.")
- [Trigger Handler Administration](https://help.salesforce.com/s/articleView?id=ind.lsc_trigger_handler_administration.htm&release=264.0.0&type=5 "View and activate trigger handlers in the Life Sciences Customer Engagement Admin Console.")
- [Create Object Metadata Cache Configuration](https://help.salesforce.com/s/articleView?id=ind.lsc_mobile_app_setup_create_object_metadata_cache_configuration.htm&release=264.0.0&type=5 "The Life Sciences Cloud Mobile app doesn’t automatically load all Salesforce objects and related data. Configure the object metadata cache to define which objects the mobile app stores locally and whether data syncs one-way or two-way between your Salesforce org and the mobile app. This configuration makes sure your sales reps have access to the data they need in the mobile app.")
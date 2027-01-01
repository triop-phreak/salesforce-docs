---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8f96638c82dbfbd2a30a8e89796d89f83720ed904ec094651362e1f1157ce3e8
title: Create Media Plan Bundles
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_about_media_plan_bundles.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_about_media_plan_bundles.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: de25111bfec58a8fdb129e1cb00707f75d94eb4aeaa20421b0b8a9fdfe11ac04
description: With Advertising Sales Management, create media plan bundles with mandatory and optional placements for digital and program or packaged linear media plans.
products:
  - Media
release: "264"
---
# Create Media Plan Bundles

With Advertising Sales Management, create media plan bundles with mandatory and optional placements for digital and program or packaged linear media plans.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

Media Plan bundles are supported for digital media plans and for program or packaged linear media plans. There are two types of bundles you can create for digital media plans:

- Bundles where the parent placement is a wrapper
- Bundles where the parent placement is editable and is treated as an individual media placement by the ad server

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)

Note

The program or packaged linear media plans support the use of only bundles where the parent placement is a wrapper.

## Create a Media Plan Bundle with a Wrapper

With Advertising Sales Management, you can create Media Plan bundles, containing mandatory and optional placements, for digital and program/package-led linear media plans.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)

Note The program/package-led linear media plans support the user of only bundles where the parent placement is a wrapper.

1. In the app launcher, search for Product and click **Vlocity Product Console**.
2. Under Product Management, click the **+** icon, associated with **Product**.
3. In the General Properties tab:
    
    - Enter the product name and product code.
    - From the Type drop-down list, select **Digital** or **TV**, depending on whether you are creating a media placement bundle for digital or linear placements.
    - Select the **Active** checkbox, and click **Save**.
4. From the Attributes and Fields tab, use the **Assign Attributes/Fields** button to assign attributes and fields to the product.
5. From the **Product Structure** tab:
    
    - Click the **+** icon associated with the product under which you want to add a child product.
    - Use the search icon in the Child Product field to find the child product to be associated with this bundle.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)
        
        Note The child product must already be created in the console before you can add it to a bundle. Only two levels of child products are currently supported by Advertising Sales Management.
    - From the Relationship Type drop-down list, select **Child**.
    - Specify a value for the Sequence field.
    - Under the Cardinality section, specify the Minimum Quantity, Maximum Quantity, and the Default Quantity.
        
        Setting a minimum quantity of 1 makes a child product mandatory in the media plan bundle, while a minimum quantity of 0 makes the child product optional in the bundle. If the value of the Minimum Quantity is 0, then in the Create or Modify Media Plan workflows, you must use **Add to Media Plan** to include the child product in your media plan.
        
        Salesforce recommends that you use the maximum possible value (99999) for the Max Quantity field.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)
        
        Note You can specify cardinality at a group level, as well as on the level of individual placements.
    - Click Save to add the child product to the Product Structure.
6. In the Pricing tab, ensure that your product bundle is associated with the appropriate price list.

## Create a Media Plan Bundle Where the Parent Product is a Media Placement

With Advertising Sales Management, you can create Media Plan bundles, containing mandatory and optional placements, for digital and program/package-led linear media plans.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)

Note

The program/package-led linear media plans support the use of only bundles where the parent product is a placement.

1. In the app launcher, search for Product and click **Vlocity Product Console**.
2. Under Product Management, click the **+** icon, associated with **Product**.
3. In the General Properties tab:
    
    - From the Object Type drop-down list, select the object type.
    - Enter the product name and product code.
    - From the Type drop-down list, select **Digital** or **TV**, depending on whether you are creating a media placement bundle for digital or linear placements.
    - Select the **Active** checkbox, and click **Save**.
4. From the Attributes and Fields tab, use the **Assign Attributes/Fields** button to assign attributes and fields to the product.
5. From the **Product Structure** tab:
    
    - Click the **+** icon associated with the product under which you want to add a child product.
    - Use the search icon in the Child Product field to find the child product to be associated with this bundle.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)
        
        Note The child product must already be created in the console before you can add it to a bundle. Only two levels of child products are currently supported by Advertising Sales Management.
    - From the Relationship Type drop-down list, select **Child**.
    - Specify a value for the Sequence field.
    - Under the Cardinality section, specify the Minimum Quantity, Maximum Quantity, and the Default Quantity.
        
        Setting a minimum quantity of 1 makes a child product mandatory in the media plan bundle, while a minimum quantity of 0 makes the child product optional in the bundle. If the value of the Minimum Quantity is 0, then in the Create or Modify Media Plan workflows, you must use **Add to Media Plan** to include the child product in your media plan.
        
        Salesforce recommends that you use the maximum possible value (99999) for the Max Quantity field.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)
        
        Note You can specify cardinality at a group level, as well as on the level of individual placements.
    - Click Save to add the child product to the Product Structure.
6. In the Pricing tab, ensure that your product bundle is associated with the appropriate price list.
7. Associate the parent product with an Ad Space Specification.
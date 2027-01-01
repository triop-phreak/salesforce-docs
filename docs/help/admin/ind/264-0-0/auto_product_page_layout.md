---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 29cb10f6dac3dbfc9f7e1e1b6605936d8215de2297417aa18e31c865e8c287c1
title: Customize the Product Page for Automotive Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_product_page_layout.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_product_page_layout.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1284e838729f8667f9cc9c3f2dd7c2cf6e08df59c5bc8a6ca2fccbefed440988
description: Capture key information about vehicles, parts, and accessories with Product records. Configure the Product page layout to capture both types of information, vehicle definitions and part definitions.
products:
  - Automotive
release: "264"
---
# Customize the Product Page for Automotive Cloud

Capture key information about vehicles, parts, and accessories with Product records. Configure the Product page layout to capture both types of information, vehicle definitions and part definitions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d35623e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d35623e66 ">To customize page layouts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d35623e66 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

We recommend that you create two record types and then create separate page layouts for these record types. You can create two record types for Vehicles and Parts. Some fields on the Product page are designed for users to define vehicle models, while others are designed to define parts and accessories.

1. Create two record types.
    1. From Setup, go to Object Manager.
    2. Search for and select **Product**.
    3. Select **Record Types**, and click **New**.
    4. Enter a record type label that's unique within the object.
    5. Enter a record type name.
        
        The Record Type Name refers to the component when using Metadata API and prevents naming conflicts on package installation in managed packages.
    6. Activate the record type.
    7. To make the record type available to a user profile, select **Make Available**.
        
        To make the record type available for all profiles, select the checkbox in the header row.
    8. Click **Next**.
    9. Select a page layout option to determine what page layout displays for records with this record type.
        
        - To apply a single page layout for all profiles, select **Apply one layout to all profiles**, and select the page layout from the dropdown list.
        - To apply different page layouts based on user profiles, select **Apply a different layout for each profile**, and select the page layout for each profile.
    10. To create another record type, click **Save & New**.
2. Add fields to the Vehicle record type Product page layout.
    1. From Setup, go to Object Manager.
    2. Search for and select **Product**.
    3. Select Page Layouts and click select the page layout corresponding to the Vehicle record type.
    4. Drag the following fields from the palette onto the Product Detail section on the page.
        
        - Business Brand
        - Make Name
        - Model Name
        - Model Year
        - Version Name
        - Vehicle Trim Type
    5. Save your changes.
3. Add fields to the Parts record type Product page layout.
    1. From Setup, go to Object Manager.
    2. Search for and select **Product**.
    3. Select Page Layouts and click select the page layout corresponding to the Parts record type.
    4. Drag the following fields from the palette onto the Product Detail section on the page.
        
        - Harmonized System Code
        - Harmonized Tariff Schedule Code
        - Manufacturer Short Name
        - Manufacturer Part Number
        - Product Line Code
        - Product Category Code
        - Universal Product Code
        - Availability Date
        - Discontinued Date
        - Environmental Protection Regulation Compliant
        - Certified
    5. Save your changes.
        
        ![Product fields](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/automotive/images/auto_page_layout_product.png)
4. Add related lists for both page layouts.
    1. From Setup, go to Object Manager.
    2. Search for and select **Product**.
    3. Select Page Layouts and click select a page layout.
    4. Drag the following related lists from the palette onto the Product Related Lists section on the page.
        
        - Assets
        - Product Warranty Terms
        - Product Items
        - Price Books
        - Child Products
        - Parent Products
        
        ![Product related lists](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/automotive/images/auto_page_layouts_product_rl.png)
5. To view product bundles, follow these steps.
    1. Open a Product record an click **Edit Page**.
    2. Drag the **Bundle Tree** component onto the page layout, either on a new or existing tab.
    3. Save your changes and activate the page layout.
        
        ![Product Bundle](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/automotive/images/auto_product_bundle.png)

#### See Also

- [_Salesforce Help_: Create Vehicle Models](https://help.salesforce.com/s/articleView?id=ind.auto_products_vehicles.htm&release=264.0.0&type=5 "Specify the make and model details of vehicles with Product records. Use Automotive Cloud to track the key details of a vehicle’s make, model, trim, version, and brand.")
- [_Salesforce Help_: Create Parts and Accessories](https://help.salesforce.com/s/articleView?id=ind.auto_products_parts_accessories.htm&release=264.0.0&type=5 "Use Product records to define the parts and accessories for a vehicle. With Automotive Cloud, you can track the key details of a part, such as the part's manufacturer part number, availability and discontinued dates, and other aspects.")
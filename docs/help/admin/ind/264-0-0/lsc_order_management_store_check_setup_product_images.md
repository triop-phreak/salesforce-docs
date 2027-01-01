---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1765a5cdb8f5ee440782cc7ff616cba1c0407a4989416724d022606256e5e724
title: Set Up Product Images for Store Check
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_order_management_store_check_setup_product_images.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_store_check_setup_product_images.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6b85faf3496cda0784488a0597d8837f4a5e4b553d193a494dcc60cfbf716d00
description: Product images give field reps a visual reference for identifying items during a store check, especially when they're offline on an iPad. Store Check shows these images from a Base64-encoded custom field on the Product2 object, so the image travels with the record and works without a live connection.
products:
  - Life Sciences
release: "264"
---
# Set Up Product Images for Store Check

Product images give field reps a visual reference for identifying items during a store check, especially when they're offline on an iPad. Store Check shows these images from a Base64-encoded custom field on the Product2 object, so the image travels with the record and works without a live connection.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d86255e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d86255e66 ">To set up product images:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d86255e66 ">Life Sciences Commercial Admin</td>

          </tr>
        </tbody>
      </table>

1. Create a custom field on the Product2 object to store the Base64-encoded image. See [Create a Custom Field on Product2](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_store_check_create_custom_field_product2.htm&release=264.0.0&type=5 "To store the Base64-encoded image string on the Product2 object, create a custom field.").
2. Fetch a product image URL using one of these methods.
    1. From a static resource. See [Create a Static Resource for a Product Image](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_store_check_create_static_resource.htm&release=264.0.0&type=5 "Create a static resource in UI Settings, then get its relative path so you can reference the product image in Life Sciences Commercial app configurations.").
    2. From an external image URL. See [Fetch Image from an External URL](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_store_check_fetch_external_image.htm&release=264.0.0&type=5 "An external URL can be hosted in Salesforce or outside Salesforce. For images hosted in Salesforce, host the image in the Documents tab. Fetch an image URL irrespective of whether the image is hosted in Salesforce or outside Salesforce.").
3. Create the integration definition. See [Create an Integration Definition for Product Images](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_store_check_create_integration_definition.htm&release=264.0.0&type=5 "Before you use the Convert Product Image to Base64 flow, create and compile the Apex provider class, then create the integration definition. The action resolves the named credential by matching its configured URL with Display URL.").
4. Add the product image URL to the **Display URL** field of the Product2 object.
    1. From the App Launcher, find and select **Products**.
    2. Open the record where you want to set the URL.
    3. Paste the copied URL into the **Display URL** field.
    4. Save your changes.
5. After you save an image URL to the **Display URL** field on the Product2 object, trigger the **Convert Product Image to Base64** flow to convert the image to Base64. See [Convert a Product Image to Base64 String](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_store_check_convert_image_base64.htm&release=264.0.0&type=5 "The Convert Product Image to Base64 flow fetches an image from a Product2 record's Display URL, converts it to Base64, and stores the result in a custom field on Product2. This flow supports internal org image URLs, such as documents and static resources, and external URLs.").
    
    The Base64 string is then synced to the mobile app to display the product.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note The Long Text Area field supports a maximum of 131,072 characters. Base64 encoding increases the size by about 33%, so the original image must be under about 90 KB.

- **[Create a Custom Field on Product2](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_store_check_create_custom_field_product2.htm&release=264.0.0&type=5)**  
    To store the Base64-encoded image string on the Product2 object, create a custom field.
- **[Create a Static Resource for a Product Image](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_store_check_create_static_resource.htm&release=264.0.0&type=5)**  
    Create a static resource in UI Settings, then get its relative path so you can reference the product image in Life Sciences Commercial app configurations.
- **[Fetch Image from an External URL](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_store_check_fetch_external_image.htm&release=264.0.0&type=5)**  
    An external URL can be hosted in Salesforce or outside Salesforce. For images hosted in Salesforce, host the image in the Documents tab. Fetch an image URL irrespective of whether the image is hosted in Salesforce or outside Salesforce.
- **[Create an Integration Definition for Product Images](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_store_check_create_integration_definition.htm&release=264.0.0&type=5)**  
    Before you use the Convert Product Image to Base64 flow, create and compile the Apex provider class, then create the integration definition. The action resolves the named credential by matching its configured URL with Display URL.
- **[Convert a Product Image to Base64 String](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_store_check_convert_image_base64.htm&release=264.0.0&type=5)**  
    The Convert Product Image to Base64 flow fetches an image from a Product2 record's Display URL, converts it to Base64, and stores the result in a custom field on Product2. This flow supports internal org image URLs, such as documents and static resources, and external URLs.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bf0cb09f2da0a777fdc00bc10c1dc8225059683335524a09122c08f9b14ff6f2
title: Create a Static Resource for a Product Image
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_order_management_store_check_create_static_resource.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_store_check_create_static_resource.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 94ecdf94da30ce290bbd26f885cd20bd1cba7c169b3b93e4966a1afb8d08e0dd
description: Create a static resource in UI Settings, then get its relative path so you can reference the product image in Life Sciences Commercial app configurations.
products:
  - Life Sciences
release: "264"
---
# Create a Static Resource for a Product Image

Create a static resource in UI Settings, then get its relative path so you can reference the product image in Life Sciences Commercial app configurations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d47180e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d47180e66 ">To create a static resource for a product image:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d47180e66 ">Life Sciences Commercial Admin</td>

          </tr>
        </tbody>
      </table>

Field users need to view product images during store visits, even when they're offline. A static resource makes an image available to the mobile app without relying on a live connection to an external site.

1. Upload an image as a static resource. Make sure you select the cache control as Public. See [Define Static Resources](https://help.salesforce.com/s/articleView?id=platform.pages_static_resources_create.htm&type=5&language=en_US).
2. Get the relative path from the URL.
    1. From Setup, use the Quick Find box to find and select **Static Resource**.
    2. Select the image file you uploaded.
        
        The image opens in a browser.
    3. Copy the relative path.
        
        For example: `/resource/1775297928000/testStaticResource`
3. Add the URL to the **Display URL** field on the product record. See [Set Up Product Images for Store Check](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_store_check_setup_product_images.htm&release=264.0.0&type=5 "Product images give field reps a visual reference for identifying items during a store check, especially when they're offline on an iPad. Store Check shows these images from a Base64-encoded custom field on the Product2 object, so the image travels with the record and works without a live connection.").
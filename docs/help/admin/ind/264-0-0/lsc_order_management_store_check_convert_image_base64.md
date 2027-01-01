---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2f6d7baebef25695c004501544e849a0b8a81ba50911adf53c33ec1b1717792e
title: Convert a Product Image to Base64 String
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_order_management_store_check_convert_image_base64.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_store_check_convert_image_base64.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5f9ca55a94f8f3037da002de3b4ecf07ec90427723f0584a1cb254ef5c1dcc1c
description: The Convert Product Image to Base64 flow fetches an image from a Product2 record's Display URL, converts it to Base64, and stores the result in a custom field on Product2. This flow supports internal org image URLs, such as documents and static resources, and external URLs.
products:
  - Life Sciences
release: "264"
---
# Convert a Product Image to Base64 String

The Convert Product Image to Base64 flow fetches an image from a Product2 record's Display URL, converts it to Base64, and stores the result in a custom field on Product2. This flow supports internal org image URLs, such as documents and static resources, and external URLs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d186872e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d186872e66 ">To convert a product image to a Base64 string:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d186872e66 ">Life Sciences Commercial Admin</td>

          </tr>
        </tbody>
      </table>

Before you begin, make sure that you've completed these setups.

- The Product2 record has a populated **Display URL** field.
- A custom field exists on the Product2 object to store the Base64-encoded image, and it's selected in the Admin Console. Name the field based on your business needs.
- The LSC4CE feature is enabled in your org.

1. Clone the **Convert Product Image to Base64** flow.
2. Create a Base64 string from the Display URL using one of these methods.
    - Convert an image automatically: Updating the **Display URL** field on a Product2 record triggers the Convert Product Image to Base64 flow, which converts the image to Base64 automatically.
    - Convert existing product images to Base64 string in bulk: For records that already have Display URL populated, automate the process using an autolaunched flow based on the Convert Product Image to Base64 flow template. Add product ID and Display URL as inputs to the flow. Create a batch job that passes `productId` and `displayUrl` to this flow, which then passes them to the Convert Image to Base64 invocable action. See [Convert Existing Product Image to Base64 String in Bulk](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_store_check_convert_existing_bulk.htm&release=264.0.0&type=5 "For records that already have Display URL populated, create an autolaunched flow using the Convert Product Image to Base64 flow logic, then pass productId and Display URL from a batch job to the flow, which forwards them to the Convert Image to Base64 invocable action.").

- **[Convert Existing Product Image to Base64 String in Bulk](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_store_check_convert_existing_bulk.htm&release=264.0.0&type=5)**  
    For records that already have Display URL populated, create an autolaunched flow using the Convert Product Image to Base64 flow logic, then pass productId and Display URL from a batch job to the flow, which forwards them to the Convert Image to Base64 invocable action.
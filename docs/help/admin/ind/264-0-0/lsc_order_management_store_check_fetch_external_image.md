---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 67aeeb5744b673478813e124e0a090aef435eedabb1ea21406d872bb221799f8
title: Fetch Image from an External URL
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_order_management_store_check_fetch_external_image.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_store_check_fetch_external_image.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 56cd37d63356a3ec06168b168f2a7b690c3fce5c8f4f8a17fb18494f98c85fa9
description: An external URL can be hosted in Salesforce or outside Salesforce. For images hosted in Salesforce, host the image in the Documents tab. Fetch an image URL irrespective of whether the image is hosted in Salesforce or outside Salesforce.
products:
  - Life Sciences
release: "264"
---
# Fetch Image from an External URL

An external URL can be hosted in Salesforce or outside Salesforce. For images hosted in Salesforce, host the image in the Documents tab. Fetch an image URL irrespective of whether the image is hosted in Salesforce or outside Salesforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d242239e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d242239e66 ">To fetch an image from an external URL:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d242239e66 ">Life Sciences Commercial Admin</td>

          </tr>
        </tbody>
      </table>

1. To use an image that's hosted in Salesforce, upload it to the Documents tab and copy its public URL. Use this approach when an external image URL is blocked by a proxy or firewall. See [Host an External Image in Salesforce](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_store_check_create_public_url.htm&release=264.0.0&type=5 "Upload an image to the Documents tab in Salesforce Classic and retrieve its public URL to populate the Display URL field on a product record. Use this approach when an external image URL is blocked by a proxy or firewall.").
2. To use an image that's hosted outside Salesforce, register or authenticate the external site so Store Check can fetch the image by URL. See [Fetch an External URL for a Product Image](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_store_check_create_external_url.htm&release=264.0.0&type=5 "Register or authenticate an external site so Store Check can fetch a product image from it by URL.").
3. Add the URL to the **Display URL** field on the product record. See [Set Up Product Images for Store Check](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_store_check_setup_product_images.htm&release=264.0.0&type=5 "Product images give field reps a visual reference for identifying items during a store check, especially when they're offline on an iPad. Store Check shows these images from a Base64-encoded custom field on the Product2 object, so the image travels with the record and works without a live connection.").

- **[Host an External Image in Salesforce](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_store_check_create_public_url.htm&release=264.0.0&type=5)**  
    Upload an image to the Documents tab in Salesforce Classic and retrieve its public URL to populate the Display URL field on a product record. Use this approach when an external image URL is blocked by a proxy or firewall.
- **[Fetch an External URL for a Product Image](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_store_check_create_external_url.htm&release=264.0.0&type=5)**  
    Register or authenticate an external site so Store Check can fetch a product image from it by URL.
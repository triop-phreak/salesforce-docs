---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 03cb7f24e7d1d5a538ecd0b92fd60d413f287349356fc1965212fd191739dcdd
title: Create a Product Usage Resource
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/um_create_a_product_usage_resource.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.um_create_a_product_usage_resource.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d4048dac26e7c2d83929dd089976814009d19648a6e0022226e9b25ab988755e
description: Associate existing usage resources with products, with a limit of one token resource per product.
products:
  - Revenue Cloud
release: "264"
---
# Create a Product Usage Resource

Associate existing usage resources with products, with a limit of one token resource per product.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Advanced license or the Revenue Cloud Billing license</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d39394e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d39394e74 ">To create product usage resource:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d39394e74 ">Usage Management Designer</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Product Usage Resource**.
2. Click **New**.
3. Select a product created with a usage model type.
4. Select a usage resource related to the selected product.
5. Select the effective start date and end date.
    
    The Usage Resource isn't part of the product after the effective end date.
6. Select a status.
    
    |  |  |
    | --- | --- |
    | Draft | Indicates that the record is still open for modifications. This is the default value. |
    | Active | Indicates that Usage Management is using this record for resource consumption calculations and you can make limited modifications. |
    | Inactive | Indicates that the record isn't in use. |
7. If necessary, select **Optional**.
    
    The Optional checkbox is applicable only when the selected product is one of the commitment usage model types. Selecting the checkbox indicates that the usage resource is optional and may or may not be included in the commitment-based product.
8. If necessary, select a token resource.
    
    This token resource is used to charge the selected usage resource.
9. Save your changes.
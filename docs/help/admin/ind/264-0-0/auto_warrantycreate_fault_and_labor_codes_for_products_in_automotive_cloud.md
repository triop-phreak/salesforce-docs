---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1b4b16a712331cff93a30d6bd9716bb3f2e979a80b2190ef9c25aa606236b026
title: Create Fault and Labor Codes for Products in Automotive Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_warrantycreate_fault_and_labor_codes_for_products_in_automotive_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_warrantycreate_fault_and_labor_codes_for_products_in_automotive_cloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6c723c524876af06239a7fb454e3975c8265d70d912159e68876b0bf909f10e4
description: Define product fault codes to standardize the typical faults in a product. Define product labor codes to standardize the type of labor services your company offers with their estimated effort. You can specify product fault codes and product labor codes in warranty term coverages to extend or restrict the product defects and labor services that are covered under a warranty term.
products:
  - Automotive
release: "264"
---
# Create Fault and Labor Codes for Products in Automotive Cloud

Define product fault codes to standardize the typical faults in a product. Define product labor codes to standardize the type of labor services your company offers with their estimated effort. You can specify product fault codes and product labor codes in warranty term coverages to extend or restrict the product defects and labor services that are covered under a warranty term.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d38105e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d38105e63 ">To create product fault codes and product labor codes:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d38105e63 ">Warranty Lifecycle Management permission set</td>

          </tr>
        </tbody>
      </table>

1. To create a product fault code, follow these steps:
    1. From the App Launcher, find and select **Product Fault Codes**.
    2. Click **New**.
    3. For Fault Code, specify a code set.
    4. To specify the product for the product fault code, enter a product.
    5. To specify the product family for the product fault code, enter a product family.
    6. Save your changes.
2. To create a product labor code, follow these steps:
    1. From the App Launcher, find and select **Product Labor Codes**.
    2. Click **New**.
    3. For Labor Code, specify a code set.
    4. To specify the product for the product labor code, enter a product.
    5. To specify the product family for the product labor code, enter a product family.
    6. To specify the estimated hours of labor effort, enter an estimated effort.
    7. Save your changes.

Create code set relationships to link the fault codes to the labor codes.
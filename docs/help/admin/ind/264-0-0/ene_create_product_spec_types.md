---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f39d27d0d6cb64d8bd2684ae74504826cd1d6d37ff5f9a0986732de97c39fcf7
title: Create Product Specification Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/ene_create_product_spec_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.ene_create_product_spec_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d5ee0eff70506aacc1ff9b759bcb4def31e8ac7d7f10ce567b7c1dd337d18d3c
description: Create Commercial and Technical product specification types and product specification record types.
products:
  - Energy and Utilities
release: "264"
---
# Create Product Specification Types

Create Commercial and Technical product specification types and product specification record types.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d16829e70">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16829e70 ">To create user profiles and users:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16829e70 ">Energy &amp; Utilities Cloud Features</td>

          </tr>
        </tbody>
      </table>

1. Create product specification types.
    1. From **Setup**, search for and select **Product Specification Type**.
    2. Select **New**.
    3. Enter Commercial for the **Specification Type Name**.
    4. Select **New**.
    5. Enter Technical for the **Specification Type Name**.
2. Create product specification record types.
    1. From **Setup**, search for and select **Product Specification Record Type**.
    2. Select **New Product Specification Record Type**.
    3. For the Commercial Record Type, select the Record Type: **Commercial**.
    4. Select the Product Specification Type: **Commercial**.
    5. Enter a name and a label.
    6. Select **Save and New**.
    7. For the Technical Record Type, select the Record Type: **Technical**.
    8. Select the Product Specification Type: **Technical**.
    9. Enter a name and a label.
    10. Disable the **is commercial** field.
    11. Save the new product specification record type.
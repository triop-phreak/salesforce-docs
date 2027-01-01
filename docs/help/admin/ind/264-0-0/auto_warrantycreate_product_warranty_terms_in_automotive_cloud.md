---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4a58fd4ceebdc3b1489e86387dd49b0b9a05d416fa707fe8e57e6a0f1243a4a6
title: Create Product Warranty Terms in Automotive Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_warrantycreate_product_warranty_terms_in_automotive_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_warrantycreate_product_warranty_terms_in_automotive_cloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 425d7ae5b0da6c0906b1030678796a41c066eadb22de4389ae7bf9ee443a4e4a
description: To assign a warranty term to a product or product family, create a product warranty term. The standard warranty terms assigned to a product or product family apply to all assets for that product or product family.
products:
  - Automotive
release: "264"
---
# Create Product Warranty Terms in Automotive Cloud

To assign a warranty term to a product or product family, create a product warranty term. The standard warranty terms assigned to a product or product family apply to all assets for that product or product family.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d124913e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d124913e63 ">To create product warranties:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d124913e63 ">Warranty Lifecycle Management permission set</td>

          </tr>
        </tbody>
      </table>

1. From a Warranty Term record, on the Product Warranty Terms related list of the Related tab, click **New**.
2. To change the warranty term, specify a Warranty Term.
3. To associate the warranty term with a product or product family, specify the Covered Product or Covered Product Family.
    
    For each Product Warranty Term record, you can associate a warranty term to either a product or a product family.
4. Save your changes.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/images/icon_example.png)

Example

The warranty manager at Neo Motors, a manufacturer, defines a warranty term called Neo Engine Standard Warranty. To assign the Neo Engine S95 product to the warranty term, she creates a product warranty term with the following details:

- Product Warranty Term 1
    - Warranty Term: Neo Engine Standard Warranty
    - Covered Product: Neo Engine S95

The warranty term is assigned to all assets for the Neo Engine S95 product.
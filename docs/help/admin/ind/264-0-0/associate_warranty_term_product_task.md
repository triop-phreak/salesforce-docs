---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bb526ffb4ae47db68ef28da3eb782bae4a28308afa0e2b410b355207e1ebfe52
title: Create a Product Warranty Term
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/associate_warranty_term_product_task.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.associate_warranty_term_product_task.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2754c448be19f6f3857b98b6beb4e27dda1f77960c9f3f8a5695914258e9e317
description: To assign a warranty term to a product or product family, create a product warranty term. The standard warranty terms assigned to a product or product family apply to all assets for that product or product family.
products:
  - Manufacturing
release: "264"
---
# Create a Product Warranty Term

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d25803e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d25803e63 ">To create and update Product Warranty Terms:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d25803e63 ">Warranty Lifecycle Management permission set</td>

          </tr>
        </tbody>
      </table>

1. From a Warranty Term record, on the Product Warranty Terms related list of the Related tab, click **New**.
2. To change the warranty term, specify a Warranty Term.
3. To associate the warranty term with a product or product family, specify the Covered Product or Covered Product Family.
    
    For each Product Warranty Term record, you can associate a warranty term to either a product or a product family.
4. Save your changes.
    
    ![A Product Warranty Term record](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/product_warranty_term.png)

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_example.png)

Example

The warranty manager at Thomas Railways Equipment, Inc., a manufacturer, defines a warranty term called Pneumatic Drill Standard Warranty. To assign the Pneumatic Drill product and the Underwater Drills family to warranty term, she creates two product warranty terms with the following details:

- Product Warranty Term 1
    - Warranty Term: Pneumatic Drill Standard Warranty
    - Covered Product: Pneumatic Drill
- Product Warranty Term 2
    - Warranty Term: Pneumatic Drill Standard Warranty
    - Covered Product Family: Underwater Drills

The warranty term is assigned to all assets for the Pneumatic Drill product and for the products under the Underwater Drills product family.
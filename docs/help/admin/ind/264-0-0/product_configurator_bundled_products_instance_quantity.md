---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7070e4873d98bb8d833a43855fe401a97e2ecfd182a0094b674acfc59fdbd198
title: Calculate End Quantity and Instance Quantity in Bundled Products
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_configurator_bundled_products_instance_quantity.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_configurator_bundled_products_instance_quantity.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 393eba28aeb43b6d4265f7941c01941e8af0fc14299215f1423cb58510712410
description: By default, when you calculate the quantity of a child product in a bundle, the constraint engine returns the end quantity, which is the total quantity of the child product across all parent instances. You can also calculate instance quantity, the quantity of the child product per instance of the parent product.
products:
  - Revenue Cloud
release: "264"
---
# Calculate End Quantity and Instance Quantity in Bundled Products

By default, when you calculate the quantity of a child product in a bundle, the constraint engine returns the end quantity, which is the total quantity of the child product across all parent instances. You can also calculate instance quantity, the quantity of the child product per instance of the parent product.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d237247e83">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d237247e83 ">To configure a product:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d237247e83 ">Product Configurator</td>

          </tr>
        </tbody>
      </table>

When you turn on the Constraint Instance Quantity setting in Revenue Settings, the constraint engine returns the instance quantity of the child product. For example, if a customer orders 3 generator sets and each set requires 2 alternators, the instance quantity is 2, the quantity per bundle. The end quantity of alternators is 6.

1. From Setup, in the Quick Find box, find and select `Revenue Settings`.
2. Turn on `Constraint Instance Quantity`.
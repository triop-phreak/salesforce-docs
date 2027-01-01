---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a04891f58a705def110acb9887e0e96ed50b30dc3a5eac9e6e068f67b942a1b1
title: Track Required Inventory in Field Service
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_create_products_required.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_create_products_required.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d61d1a32f0aba8a5c37e8b48b80b983783659cdeda47fead1a9729e832cd0a5f
description: If a work order needs to be completed by a carpenter with a hand saw, don’t assign it to an electrician with a voltmeter! Add products required to work types, work orders, and work order line items to ensure that the assigned service resource arrives with the right equipment.
products:
  - Field Service
release: "264"
---
# Track Required Inventory in Field Service

If a work order needs to be completed by a carpenter with a hand saw, don’t assign it to an electrician with a voltmeter! Add _products required_ to work types, work orders, and work order line items to ensure that the assigned service resource arrives with the right equipment.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service and Operations core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d32789e75">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d32789e75 ">To view products required:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d32789e75 ">Read on the parent object (work orders or work types) AND Read on products</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d32789e75 ">To create, update, or delete products required on work orders or work order line
              items:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d32789e75 ">Edit on work orders AND Read on products</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d32789e75 ">To create, update, or delete products required on work types:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d32789e75 ">Edit on work types AND Read on products</td>

          </tr>
        </tbody>
      </table>

Adding required products to work types saves you time and keeps your business processes consistent. Work orders and work order line items inherit their work type’s required products.

For example, if all light bulb replacement jobs require a ladder and a light bulb, add the ladder and light bulb as required products to your Light Bulb Replacement work type. When it’s time to create a work order for a customer’s light bulb replacement, applying that work type to the work order adds the required products.

Here’s how to add a required product to a work order, work order line item, or work type.

1. Navigate to the record that needs required products.
2. In the Products Required related list, click **New**.
3. Use the lookup field to select a product.
4. Enter the quantity required.
5. Select a quantity unit of measure.
6. Click **Save**.

#### See Also

- [Product Item and Inventory Fields](https://help.salesforce.com/s/articleView?id=service.fs_parts_fields.htm&release=264.0.0&type=5 "Product items, product item transactions, products required, and products consumed have the following fields. Sometimes you can't see or edit certain fields because of your page layout and field-level security settings.")
- [Guidelines for Creating Work Types for Field Service](https://help.salesforce.com/s/articleView?id=service.fs_work_type_guidelines.htm&release=264.0.0&type=5 "Work types help you standardize your field service processes. Learn about inherited work type settings, required skills and products, auto-created service appointments, and attaching knowledge articles.")
- [Add Required Skills to Work Orders or Work Types for Field Service](https://help.salesforce.com/s/articleView?id=service.fs_required_skills.htm&release=264.0.0&type=5 "Ensure that every field service appointment is assigned to a service resource with the right skills. Add skill requirements to work types, work orders, and work order line items so they can be checked against a service resource’s assigned skills.")
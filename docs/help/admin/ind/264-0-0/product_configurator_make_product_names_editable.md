---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1e45c13273223059589e6bc148bf7de119f9ade1c7c34c08e392f557a247affe
title: Make Product Names Editable in Product Option Cards
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_configurator_make_product_names_editable.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_configurator_make_product_names_editable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4dcb8d7dd093f1cfeb4b046115dab12aa89b06dfc999a44f43f6d87297bacadf
description: Give sales reps access to edit product names from the product option cards during bundle configurations.
products:
  - Revenue Cloud
release: "264"
---
# Make Product Names Editable in Product Option Cards

Give sales reps access to edit product names from the product option cards during bundle configurations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d168667e78">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d168667e78 ">To create and edit a product configuration flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d168667e78 ">Product Configurator</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d168667e78 ">To change field accessibility:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d168667e78 ">Customize Application AND Manage Profiles and Permission Sets</td>

          </tr>
        </tbody>
      </table>

If you cloned the Default Product Configurator flow after Winter ’27, product names are read-only by default. To make them editable, grant edit access to the Custom Product Name field on the transaction line item objects and set the Read-Only Product Name flow attribute to false in your custom product configurator flow. Only child product names are editable.

## Provide Edit Access to the Custom Product Name Field

Set field-level security on the Custom Product Name field on the Quote Line Item and Order Product (OrderItem) objects. Product Configurator shows the edit icon next to the product name on an option card only to users who have edit access to this field.

Go to the object management settings of the Quote Line Item and Order Product objects, and edit the field-level security of the Custom Product Name field.

Select **Visible** and deselect **Read-Only** for user profiles of that require edit access.

See [Modify Field Access Settings](https://help.salesforce.com/s/articleView?id=platform.modifying_field_access_settings.htm&type=5&language=en_US).

## Set the Read-Only Product Name Flow Attribute

1. From Setup, in the Quick Find box, enter Flow, and then select **Flows**.
2. Open your product configurator flow.
3. Edit the screen element and select the **Product Configurator Option Groups** component.
4. To enable editing of product names on option cards, for the Read-Only Product Name attribute, select **{!$GlobalConstant.False}**.
5. Save your changes and activate the flow.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 19e10172d97219449705347a3a24280004c8b2c3571d7fa83f3ff6f26d044d00
title: Configure Attribute Display on Product Option Cards
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_configurator_attribute_display_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_configurator_attribute_display_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dc800af118b16c8fa5e98141018419d205afe4f58f86354aeba4763c410eeb47
description: Show product attributes on the product option cards, where sales reps can edit them during bundle configurations.
products:
  - Revenue Cloud
release: "264"
---
# Configure Attribute Display on Product Option Cards

Show product attributes on the product option cards, where sales reps can edit them during bundle configurations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d88517e80">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d88517e80 ">To create and edit a product configuration flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d88517e80 ">Product Configurator</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Flow, and then select **Flows**.
2. Open your product configurator flow.
3. Edit the screen element and select the **Product Configurator Option Groups** component.
4. To show product attributes on the option cards, for the Display Option Card Attributes attribute, select **{!$GlobalConstant.True}**.
5. For the Option Card Attributes Limit attribute, specify the number of product attributes that you want to show on the option cards.
    
    You can show up to 5 attributes.
6. Save your changes and activate the flow.

The attributes that appear on each option card are determined by the sequence you define for the product attributes. Set the sequence by updating the Sequence field in the Attribute Definition Information section when you [edit the product attribute](https://help.salesforce.com/s/articleView?id=ind.product_catalog_configure_product_attributes.htm&language=en_US) or [the product classification attribute](https://help.salesforce.com/s/articleView?id=ind.product_catalog_edit_product_classification_attributes.htm&language=en_US). For example, if you set the attributes limit to 5, only the product attributes with sequence numbers 1 through 5 appear on the option card.
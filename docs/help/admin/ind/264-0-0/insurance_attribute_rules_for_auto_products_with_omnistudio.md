---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2b9bac9252394c29f8c7d8980b033f74d6d8c07c598d6ab6dd5dff878f4f02d8
title: Attribute Rules for Auto Products
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_attribute_rules_for_auto_products_with_omnistudio.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_attribute_rules_for_auto_products_with_omnistudio.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 39b25384586b08c9870c8d6dee831559b0cb93e47ff370b2ab4305de8e9b5c16
description: "The Multi Auto product includes the following attribute rules:"
products:
  - Insurance
release: "264"
---
# Attribute Rules for Auto Products

The Multi Auto product includes the following attribute rules:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d376860e36">
            <p style="margin-bottom:0;">Attribute with Rule</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d376860e42">
            <p style="margin-bottom:0;">Rule Type</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d376860e48">
            <p style="margin-bottom:0;">Spec It's On</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d376860e54">
            <p style="margin-bottom:0;">Override*</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Attribute with Rule" class="slds-cell-wrap" style="vertical-align:top;" headers="d376860e36 ">
            <p style="margin-bottom:0;">Comp Deductible</p>
          </td>

          <td data-label="Rule Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d376860e42 ">
            <p style="margin-bottom:0;">Message</p>
          </td>

          <td data-label="Spec It's On" class="slds-cell-wrap" style="vertical-align:top;" headers="d376860e48 ">
            <p style="margin-bottom:0;">Collision coverage spec</p>
          </td>

          <td data-label="Override*" class="slds-cell-wrap" style="vertical-align:top;" headers="d376860e54 ">
            <p style="margin-bottom:0;">Yes</p>
          </td>

        </tr>
      </tbody>
    </table>

\* If an attribute rule has Override = Yes, that means the rule was set on the instance of the child spec that's attached to the Multi Auto root product spec. That means that the instance of the child spec on Multi Auto overrides the child spec.

To learn about how child spec inheritance and overrides work, see [Insurance Product Inheritance](https://help.salesforce.com/s/articleView?id=ind.insurance_insurance_product_inheritance_604117.htm&release=264.0.0&type=5 "Insurance product modeling includes two levels of inheritance: child spec inheritance and product class inheritance. By using inheritance, you can cut down the amount of time you spend individually creating every product model in your product catalog.").
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 205ed77e6b11e2f2ba6c54956e69fdbf9dfd00b68767679789820d60fc63b23a
title: Missing Types for Explicit Product Recommendations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_special_cases_of_recommendations.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_special_cases_of_recommendations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c3c1d136ddb80b8d2014486d7e01d6b394d98198ec2cc5b8d71623256c85e34d
description: In B2C Commerce, Business Manager uses Recommendation Type values when you create or filter pairings. If those values are missing, or if a source or target is no longer in the catalog, the pairing still appears.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Missing Types for Explicit Product Recommendations

In B2C Commerce, Business Manager uses **Recommendation Type** values when you create or filter pairings. If those values are missing, or if a source or target is no longer in the catalog, the pairing still appears.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d232051e44">Scenario</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d232051e47">B2C Commerce Behavior</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d232051e44 ">A recommendation pairing exists but its type is no longer
              in the <strong class="uicontrol">Recommendation Type</strong> list.</td>

            <td data-label="B2C Commerce Behavior" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d232051e47 ">Business Manager shows that type as a number, with no display
              name. The number doesn't appear in the type filter. Open the pairing to
              see the number.</td>

          </tr>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d232051e44 ">The <strong class="uicontrol">Recommendation Type</strong> list has no values.</td>

            <td data-label="B2C Commerce Behavior" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d232051e47 ">Create a new pairing only when the
              <strong class="uicontrol">Recommendation Type</strong> list has at least one valid type.
            </td>

          </tr>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d232051e44 ">A source or target (for example, a category or product) is no
              longer in the catalog, but the pairing remains.</td>

            <td data-label="B2C Commerce Behavior" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d232051e47 ">
              <p>The pairing still appears in Recommendations in Business Manager. Delete
                the pairing there. Product IDs still appear for the source and target, and
                the names show <strong class="uicontrol">Not Available</strong>.</p>
              <p style="margin-bottom:0;">Exports include these pairings. Imported pairings that
                point to missing products don't appear for shoppers.</p>
            </td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Explicit Product Recommendations in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_explicit_recommendations.htm&release=264.0.0&type=5 "In B2C Commerce, explicitly select which products appear together and how the storefront identifies the pairing, which stays until you change it. Link a source, such as a product or a category, to one or more targets, and assign a type such as cross-sell or up-sell.")
- [Create Explicit Product Recommendations in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_creating_recommendations.htm&release=264.0.0&type=5 "In B2C Commerce, create a pairing from a product or category to one or more target products in Business Manager. Shoppers see the recommended products in the storefront.")
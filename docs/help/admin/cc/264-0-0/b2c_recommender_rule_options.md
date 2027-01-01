---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6ba4b67d427c997a3ff96bb2d4b788aebb49ebdb1c4b9753d6331bd09bffa4f2
title: Recommender Rule Actions, Fields, and Values
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_recommender_rule_options.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_recommender_rule_options.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1d7c7cf03263a63f3fd0fe89ef45b1e8a05cff3a15397ed7a40e9b933b26f11f
description: Describes the actions, fields, and field values for B2C Commerce Einstein recommender rules, and which recommenders support each field.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Recommender Rule Actions, Fields, and Values

Describes the actions, fields, and field values for B2C Commerce Einstein recommender rules, and which recommenders support each field.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

To add a rule to a B2C Commerce Einstein recommender, see [Add Rules to a B2C Commerce Einstein Recommender](https://help.salesforce.com/s/articleView?id=cc.b2c_recommender_create_apply_rules.htm&release=264.0.0&type=5 "Add a rule to a B2C Commerce Einstein recommender in Einstein Configurator to show, hide, promote, or demote products.").

## Rule Actions

B2C Commerce Einstein has four rule actions.

- **Show**: Einstein shows only items that match the specified field values and hides items that don't match.
- **Hide**: Einstein hides items that match the specified field values.
- **Promote**: Einstein raises matching product IDs so they can appear in the list of recommended product IDs.
- **Demote**: Einstein lowers matching product IDs so they can fall outside the list of recommended product IDs.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note When you configure rules, make sure that the rules don't conflict. For example, don't show and hide the same products, and don't promote and demote the same products.

## Rule Fields

This table lists the rule fields in B2C Commerce and the recommenders that support each field.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d40838e99">Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d40838e102">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d40838e105">Supported Recommenders</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d40838e99 ">Select anchor field</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40838e102 ">
              <p>The anchor field uses the category and attributes available within the product
                catalog that's assigned to the site.</p>
              <p>Einstein compares the anchor field and the
                anchor value to each recommended product returned by the recommender's strategies.
                If the recommended product's field value matches the value in the anchor field,
                Einstein applies the rest of the rule and runs the action.</p>
              <p style="margin-bottom:0;">If you select
                <strong class="uicontrol">Any Product</strong> as the anchor field, you can't specify an
                anchor value. In this case, all products count as matches, so Einstein applies the
                rest of the rule and runs the action.
              </p>
            </td>

            <td data-label="Supported Recommenders" class="slds-cell-wrap" style="vertical-align:top;" headers="d40838e105 ">Product to Product</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d40838e99 ">Select anchor value</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40838e102 ">
              <p>The anchor value uses the category and attributes metadata assigned to products
                within the catalog that's assigned to the site.</p>
              <p>The value assigned to the anchor
                field.</p>
              <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                <div class="slds-media slds-media_responsive">
                  <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png" alt="Note"></span></div>
                  <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> This field doesn't appear for <strong class="uicontrol">Any Product</strong>
                    anchor fields.</div>
                </div>
              </div>
            </td>

            <td data-label="Supported Recommenders" class="slds-cell-wrap" style="vertical-align:top;" headers="d40838e105 ">Product to Product</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d40838e99 ">Select action</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40838e102 ">The action to run on matching products (see Rule Actions above).</td>

            <td data-label="Supported Recommenders" class="slds-cell-wrap" style="vertical-align:top;" headers="d40838e105 ">All</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d40838e99 ">Select field</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40838e102 ">The field to compare with each recommended product returned by the
              recommender's strategies. For the values to match, see
              <strong class="uicontrol">Select values</strong>.
            </td>

            <td data-label="Supported Recommenders" class="slds-cell-wrap" style="vertical-align:top;" headers="d40838e105 ">All</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d40838e99 ">Select values</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40838e102 ">Specifies one or more values for the field you selected in <strong class="uicontrol">Select
                field</strong>.</td>

            <td data-label="Supported Recommenders" class="slds-cell-wrap" style="vertical-align:top;" headers="d40838e105 ">All</td>

          </tr>
        </tbody>
      </table>

## Attribute Requirements for Rule Fields

B2C Commerce Einstein supports Boolean, string, set of string, and enum of string attributes. When you configure attributes:

- To protect storefront performance and the shopper experience, a field with a uniqueness percent over 25% doesn't appear in Einstein Configurator for rules. The uniqueness percent is the number of unique values divided by the total number of values in the field.
- You can make a field with a uniqueness percent under 25% web-usable. Einstein automatically marks set of string fields under 25% uniqueness as web-usable. Every other attribute type requires a Salesforce support case to make the attribute web-usable.

## Category Fields and Example

In B2C Commerce Einstein, Einstein Configurator builds category fields from the Business Manager category assignment for products, as shown in this image.

![Category assignment in Business Manager.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_bm_rule_values.png)

  
| Callout | Value Category | Definition |
| --- | --- | --- |
| 1 | all\_assigned\_categories | Represents all the category IDs the product is assigned to, including parent categories. |
| 2 | classification\_category | Represents the classification category name field of the product type: base product. If no classification category radio button is selected, the primary category path applies. |
| 3 | primary\_category | Represents the primary category path of the product type: base product. |
| N/A | brand | Represents the brand value on the product general tab. |

In this example, all assigned category IDs (1) appear in the Category ID column. The merchant defined the product, GoBrew, as a classification category (2), and assigned it to the primary category (3) Shop All > Drinks > Coffee.

To recommend similar items, create a rule in Einstein Configurator to show only products that match the primary category Shop All > Drinks > Coffee when the shopper views the GoBrew product details page.

Use the **Match Anchor** field value to filter recommendations based on the primary category of the product details page.

For example: `Show Primary Category = Match Anchor`

When you apply this rule, Einstein filters out products that don't share the primary category of the viewed product. Shoppers then see recommendations from that category.

#### See Also

- [Configure a B2C Commerce Einstein Recommender for Product Recommendations](https://help.salesforce.com/s/articleView?id=cc.b2c_recommender_config_product_recommendation.htm&release=264.0.0&type=5 "Create a B2C Commerce Einstein recommender in Einstein Configurator, choose its type and strategies, and add optional rules.")
- [Preview Recommender Output in B2C Commerce Einstein](https://help.salesforce.com/s/articleView?id=cc.b2c_preview_recommender_output.htm&release=264.0.0&type=5 "Preview the products that a B2C Commerce Einstein recommender returns for the anchors you specify.")
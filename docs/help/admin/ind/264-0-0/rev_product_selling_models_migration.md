---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d4968ff39d8b13de5378110680510f4b3971b1dd15ea358b3a57f20e2ea5a107
title: Migrate Product Selling Models to Revenue Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_product_selling_models_migration.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_product_selling_models_migration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d22edfadc2761e4221e97f7e89e09eb471a9d85a1da1332f182a463ddafdd76f
description: When migrating from Salesforce CPQ to Revenue Cloud, the method for defining how a product is sold, such as one-time, subscription, or evergreen, changes significantly. Revenue Cloud uses product selling models, decoupling the selling method from the product definition. This shift allows a single Product record to support multiple selling strategies simultaneously, reducing catalog duplication.
products:
  - Revenue Cloud
release: "264"
---
# Migrate Product Selling Models to Revenue Cloud

When migrating from Salesforce CPQ to Revenue Cloud, the method for defining how a product is sold, such as one-time, subscription, or evergreen, changes significantly. Revenue Cloud uses product selling models, decoupling the selling method from the product definition. This shift allows a single Product record to support multiple selling strategies simultaneously, reducing catalog duplication.

## Core Differences between Salesforce CPQ and Revenue Cloud

In Salesforce CPQ, the selling model is hard-coded onto the Product record using specific fields. Revenue Cloud abstracts the selling logic into a separate object called the Product Selling Model (PSM).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d193095e46">Element</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d193095e49">Salesforce CPQ</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d193095e52">Revenue Cloud</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d193095e46 ">Definition</td>

            <td data-label="Salesforce CPQ" class="slds-cell-wrap" style="vertical-align:top;" headers="d193095e49 ">
              <p>A product’s behavior is determined by the Subscription Pricing field.</p>
              <ul>
                <li>If Subscription Pricing is populated, the product is treated as a
                  subscription.</li>

                <li>If Subscription Pricing is blank, the product is treated as a one-time
                  asset.</li>

              </ul>
            </td>

            <td data-label="Revenue Cloud" class="slds-cell-wrap" style="vertical-align:top;" headers="d193095e52 ">You create Product Selling Model records (One-Time, Term-Defined, or Evergreen)
              and associate them with products using Product Selling Model Options.</td>

          </tr>
          <tr class="">
            <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d193095e46 ">Product Selling Model Options</td>

            <td data-label="Salesforce CPQ" class="slds-cell-wrap" style="vertical-align:top;" headers="d193095e49 ">Because these fields are static on the Product record, you generally cannot
              sell the exact same SKU as both a one-time purchase and a subscription. To achieve
              this, users typically clone the record to create two distinct products.</td>

            <td data-label="Revenue Cloud" class="slds-cell-wrap" style="vertical-align:top;" headers="d193095e52 ">A single Product record can have multiple product selling model options. This
              allows a sales representative to select the selling model at runtime without the
              admin needing to manage duplicate SKUs.</td>

          </tr>
        </tbody>
      </table>

## Migration Mapping Strategy

Use this table to map your existing Salesforce CPQ pricing configuration to Revenue Cloud structures.

  
| Salesforce CPQ Configuration | Revenue Cloud Equivalent | Migration Logic |
| --- | --- | --- |
| The Subscription Pricing value is null. | Product Selling Model with Type as One Time. | Create a product selling model with the type as One Time. Associate it with the product to handle standard asset sales. |
| The Subscription Pricing value is Fixed Price. | Product Selling Model with Type as Term-Defined. | Create a product selling model with the type as Term-Defined. Define the pricing term and the pricing term unit. |
| The Subscription Type value is Evergreen. | Product Selling Model with Type as Evergreen. | Create a product selling model with the type as Evergreen. This supports recurring billing without a predefined end date. |
| Prorate Precision | Proration Policy | In Salesforce CPQ, proration is largely handled by the Subscription Prorate Precision package setting. In Revenue Cloud, you must explicitly create a Proration Policy record and link it to your Term-Defined or Evergreen product selling model options. |

## Key Migration Considerations

Keep these considerations in mind when migrating product selling models.

- Price Book Entries: When creating price book entries in Revenue Cloud, you must specify the product selling model.
- Usage-Based Products: For products priced based on consumption, you configure the selling model as Term-Defined or Evergreen, and then associate product usage resources and rate cards to handle the consumption logic.

After you understand about [product structures and attributes](https://help.salesforce.com/s/articleView?id=ind.rev_product_and_attributes_migration.htm&release=264.0.0&type=5 "When migrating from Salesforce CPQ to Revenue Cloud, understanding the way product structures and attributes are defined is critical for a successful transition. Product Catalog Management in Revenue Cloud enables you to consolidate your catalog while simplifying maintenance through an attribute-driven data model."), [product bundles](https://help.salesforce.com/s/articleView?id=ind.rev_product_bundle_migration.htm&release=264.0.0&type=5 "When migrating from Salesforce CPQ to Revenue Cloud, the fundamental concept of bundling, that is selling multiple items together as a single unit, remains. However, Revenue Cloud shifts configuration from a purely relationship-based model to a structured, component-based model that leverages product classifications for dynamic inclusion."), and product selling models in Revenue Cloud, [migrate product data](https://help.salesforce.com/s/articleView?id=ind.rev_asset_migration_pricebookentries_and_products.htm&release=264.0.0&type=5 "Before you migrate asset data, create Product and Price Book Entry records that the asset data references. Use the composite graph and sObject API to create these records.").
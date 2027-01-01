---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 68633504095efe149ede6c7414b15e6938ee900045b720c612dc4287f1560f2e
title: Tactic Product Conditions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_concept_tactic_product_conditions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_concept_tactic_product_conditions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f6a698d2f63251083ed170bc50a4cc6bb78d76898578a252348644f49a5d815c
description: Tactic product conditions capture KPI values for a tactic's products at the configured level, and can be created automatically by a nightly batch based on your condition settings.
products:
  - Consumer Goods
release: "264"
---
# Tactic Product Conditions

Tactic product conditions capture KPI values for a tactic's products at the configured level, and can be created automatically by a nightly batch based on your condition settings.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
              Cloud is enabled</p>
          </td>

        </tr>
      </tbody>
    </table>

Tactic product conditions contain relevant detail about the corresponding tactic and products—Standard and BOM—at the configured product level.

When condition creation is enabled for your sales org, promotion template, and tactic template, the system automatically creates tactic product conditions with or without any time constraint when a nightly batch is launched and specific criteria are met.

Tactic product conditions are categorized into external and internal depending on the table in which the conditions are stored:

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)

Note When conditions are created, the system generates a unique off-platform ID for each condition in the Tactic Product Condition table. This ID is used to uniquely identify a condition in the Tactic Product Condition table. For internal conditions, the off-platform IDs are mapped to the Account Product Measure table to create a relation between the records that are present in both tables. The relation is used while updating or deleting conditions.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)

Note When the Check For Duplicates field of the Tactic Definition Creation Definition (TCCD) record that’s used for creating the condition is set to True, while creating internal conditions, the system checks for duplicate conditions in the Account Product Measure table.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)

Note Tactic product conditions define the relationship between a tactic, a product, and KPI values. If a tactic, product, or KPI value is missing, the system can't generate or maintain the condition.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)

Note To create tactic product conditions for promotions, you must provide KPI values for tactic products.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)

Note Weekly and monthly totals can differ slightly in decimal precision because the system distributes carryover rounding across different numbers of periods. This behavior can occur when you turn on View and Edit for Months and Quarters in the sales organization.

To align Tactic Product Condition (TPC) values with weekly totals, create the `UseWeekTotalsForTpc` system setting and set `Value__c` to true. If this setting is false or missing, TPC calculation remains unchanged.

- External conditions: The conditions stored in the Tactic Product Condition table. The system stores all conditions in this table by default.
- Internal Conditions: The tactic product conditions that are additionally stored in the Account Product Measure table when the Condition Creation Definition Level field of the tactic template is set to Tactic and the Target field of the tactic condition creation definition record contains Internal.

To generate a tactic product condition from a promotion:

1. Add the tactic to the promotion.
2. Provide KPI values for the tactic products.
3. Set the tactic's **Condition Maintenance** field to Upsert.
4. Save your changes.

## Configurations for Creating Tactic Product Conditions

Depending on the condition creation definition level that’s selected in the tactic template, the system uses the configurations defined either in the tactic template or the TCCD records to create conditions for tactic products (standard and BOM). See the table for more details:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d74672e139">If the Condition Creation Definition Level is set to</th>
            <th scope="colgroup" class="slds-cell-wrap" colspan="3" style="vertical-align:top;" id="d74672e142">then</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="If the Condition Creation Definition Level is set to" class="slds-cell-wrap" rowspan="6" style="vertical-align:top;" headers="d74672e139 ">Tactic Template</td>

            <td data-label="then" class="slds-cell-wrap" colspan="3" style="vertical-align:top;" headers="d74672e142 ">The system uses the configurations, such as the Condition
              Source KPI, Condition Product Group Level, Condition Change Rule, and Additional Condition
              KPIs that are defined in the tactic template to create conditions in this way:</td>

          </tr>
          <tr class="">
            <td data-label="then" class="slds-cell-wrap" style="vertical-align:top;" headers="d74672e142 ">If the BOM Scope of the Condition Source KPI is set to</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d74672e142 ">And Condition Product Group Level is set to</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d74672e142 ">Then</td>

          </tr>
          <tr class="">
            <td data-label="then" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d74672e142 ">Product</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d74672e142 ">Product</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d74672e142 ">Conditions are created at the Product level for standard products.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d74672e142 ">Product group</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d74672e142 ">Conditions are created at the specified product-group level only.</td>

          </tr>
          <tr class="">
            <td data-label="then" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d74672e142 ">Product and Header</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d74672e142 ">Product</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d74672e142 ">Conditions are created at the Product level for both standard and BOM header
              products.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d74672e142 ">Product group</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d74672e142 ">Conditions are created at the specified product-group level only.</td>

          </tr>
          <tr class="">
            <td data-label="If the Condition Creation Definition Level is set to" class="slds-cell-wrap" rowspan="13" style="vertical-align:top;" headers="d74672e139 ">Tactic</td>

            <td data-label="then" class="slds-cell-wrap" colspan="3" style="vertical-align:top;" headers="d74672e142 ">The system uses the configurations, such as the Source KPI
              Definition, Product Level, Change Rule, Measure Code, and Additional KPI Definitions that
              are defined in the TCCD records created for the tactics to create conditions in this
              way:</td>

          </tr>
          <tr class="">
            <td data-label="then" class="slds-cell-wrap" style="vertical-align:top;" headers="d74672e142 ">If the BOM Scope of the Source KPI Definition is set to</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d74672e142 ">And Product Level is set to</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d74672e142 ">Then</td>

          </tr>
          <tr class="">
            <td data-label="then" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d74672e142 ">Product</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d74672e142 ">Product</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d74672e142 ">Conditions are created at the Product level for standard products.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d74672e142 ">Product group</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d74672e142 ">Conditions are created at the specified product-group level only.</td>

          </tr>
          <tr class="">
            <td data-label="then" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d74672e142 ">Product and Header</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d74672e142 ">Product</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d74672e142 ">Conditions are created at the Product level for both standard and BOM header
              products.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d74672e142 ">Product group</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d74672e142 ">Conditions are created at the specified product-group level only.</td>

          </tr>
          <tr class="">
            <td data-label="then" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d74672e142 ">Header</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d74672e142 ">Product</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d74672e142 ">Conditions are created at the Product level for BOM header products.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d74672e142 ">Product group</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d74672e142 ">Conditions aren’t created.</td>

          </tr>
          <tr class="">
            <td data-label="then" class="slds-cell-wrap" style="vertical-align:top;" headers="d74672e142 ">Component</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d74672e142 ">Component</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d74672e142 ">Conditions are created for each BOM Component1 of the BOM header products.</td>

          </tr>
          <tr class="">
            <td data-label="then" class="slds-cell-wrap" style="vertical-align:top;" headers="d74672e142 ">Product and Component</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d74672e142 ">Product</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d74672e142 ">Conditions are created at the Product level for both standard products and BOM header
              products.</td>

          </tr>
          <tr class="">
            <td data-label="then" class="slds-cell-wrap" style="vertical-align:top;" headers="d74672e142 ">—</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d74672e142 ">Product group</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d74672e142 ">Conditions are created at the specified product-group level only.</td>

          </tr>
          <tr class="">
            <td data-label="then" class="slds-cell-wrap" style="vertical-align:top;" headers="d74672e142 ">—</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d74672e142 ">Component</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d74672e142 ">Conditions are created for both standard products and BOM components.</td>

          </tr>
          <tr class="">
            <td data-label="then" class="slds-cell-wrap" style="vertical-align:top;" headers="d74672e142 ">A BOM scope combination </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d74672e142 ">None</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d74672e142 ">The system automatically determines the suitable product level at which conditions are
              created based on the user actions.</td>

          </tr>
        </tbody>
      </table>

## Creating Tactic Product Conditions

See the different types of tactic product conditions and the criteria for creating the conditions.

Ensure that:

- For at least one active tactic, the Enable Tactic Condition Creation and Enable Condition Creation options of the corresponding sales org, promotion template, and tactic template are selected.
- The Condition Maintenance option of the tactic is set to Upsert.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)

Note The Condition Maintenance option doesn’t appear in the UI. Use project-specific processes, such as workflows and triggers, to update this option to create conditions.

Conditions Without Time Constraint

The system creates tactic product conditions without time constraint only when the Condition Change Rule option of the corresponding tactic template is set to Update.

Conditions with Time Constraint

The system creates tactic product conditions with time constraint only when the Condition Change Rule option of the corresponding tactic template is set to Finish.

The creation of conditions based on product assortments is additionally dependent on the selection of the Consider Account Product List option of the corresponding promotion template, as described in this table.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d74672e420">Scenario</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d74672e423">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d74672e420 ">The Consider Account Product List option of the corresponding promotion template is
              deselected. </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d74672e423 ">The system creates tactic product conditions without time constraint only when the
              Condition Change Rule option of the corresponding tactic template is set to Update.</td>

          </tr>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d74672e420 ">The Consider Account Product List option of the corresponding promotion template is
              deselected.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d74672e423 ">The system creates tactic product conditions with time constraint only when the
              Condition Change Rule option of the corresponding tactic template is set to Finish. Also the
              start date of the relevant tactic timeframe, considering the time scope of the condition
              source KPI, is greater than the current date. Or, the current date is within the time range
              of the relevant tactic timeframe (Date From of the tactic considering the time scope of the
              condition source KPI &lt;= current date &lt;= Date Thru of the tactic considering the time
              scope of the condition source KPI).</td>

          </tr>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d74672e420 ">The Consider Account Product List of the corresponding promotion template is selected
              for a time-dependent sales org (Account Product List Type = Time-Dependent).</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d74672e423 ">
              <p>For all such tactics, the system verifies that the Condition Product Group Level of
                the corresponding tactic template is set to Product. Then, the system determines the
                products for which the time-dependent account product list timeframe overlaps with the
                relevant tactic timeframe, considering the time scope of the condition source KPI). The
                system considers the first time-dependent account product list for the determined products
                and creates tactic product conditions for the same.</p>
              <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                <div class="slds-media slds-media_responsive">
                  <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png" alt="Note"></span></div>
                  <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> If the Condition Product Group
                    Level of the corresponding tactic template isn’t set to Product, then the conditions are
                    created based on the relevant tactic timeframe.</div>
                </div>
              </div>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)

Note The system doesn’t create, update, or delete conditions for the tactics for which the relevant timeframe, which is based on the time scope of the KPI definition, is completely in the past (Date Thru of the tactic timeframe < current date).

## Updating Tactic Product Conditions

The system updates the tactic product conditions with or without time constraint when one of these values is edited:

- The start and end dates of the corresponding tactic timeframe
- The time scope of the KPI definition assigned to the tactic template
- The condition source KPI or the condition product-group level of the corresponding tactic template
- The promotion phase related to the tactic
- The total value at the product-group level

For conditions with time constraint, when the condition is in the future, the value is updated with the new value. For running conditions, the system ends the condition at the current date and a new condition is created starting with the next date.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)

Note These updates are independent of the selection of the Consider Account Product List attribute.

Conditions that are created based on product assortments are updated when the time-dependent account product list timeframe is updated and doesn't overlap with the relevant tactic timeframe. After the conditions are generated, only actual changes in the conditions are updated in both Tactic Product Condition and Account Product Measure tables.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)

Note When a condition is updated, the Valid From and Valid Thru fields of the tactic product condition are updated.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)

Note For internal conditions, in addition to the Tactic Product Condition table, the system updates the condition records in the Account Product Measure table as well.

## Deleting Tactic Product Conditions

The system deletes the tactic product conditions with or without time constraints when one of these conditions is met:

- The Condition Maintenance option of the corresponding tactic is set to Delete.
- The corresponding tactics or products are deleted.
- The relevant timeframe (considering the time scope of the condition source KPI) is removed from the tactic.
- The total value of the level where the condition is created in the product hierarchy grid is removed.

Conditions that are created based on product assortments are deleted when:

- A product is no longer listed.
- A product is removed from the time-dependent account product list.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)

Note

- The system doesn’t delete conditions for which the relevant tactic timeframe is running, that is, the Valid Thru of the conditions is set to the current date.
- When an external condition is deleted, the system sets the Status field of the Tactic Product Condition table to Deleted. In case of internal conditions, the conditions are deleted or removed from the Account Product Measure table.

- **[Example of Tactic Product Conditions](https://help.salesforce.com/s/articleView?id=ind.tpm_reference_example_tactic_product_conditions.htm&release=264.0.0&type=5)**  
    Here are a few scenarios in which the system creates conditions.
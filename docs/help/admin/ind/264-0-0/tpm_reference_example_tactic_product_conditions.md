---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 76746fd964a7a23dc2c375ecf12911cebd5656a855ec4105121f45763a2617c6
title: Example of Tactic Product Conditions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_reference_example_tactic_product_conditions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_reference_example_tactic_product_conditions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2b762294c7ede5947b21e35e6d68ec88b4a9f65f4110ee533c77c6c066e5eb15
description: Here are a few scenarios in which the system creates conditions.
products:
  - Consumer Goods
release: "264"
---
# Example of Tactic Product Conditions

Here are a few scenarios in which the system creates conditions.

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

![Condition Creation without Time Constraint (Condition Change Rule = Update)](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_example.png)

Condition Creation without Time Constraint (Condition Change Rule = Update)

Consider this data for Customer ABC:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:25%">
              <col style="width:25%">
              <col style="width:25%">
              <col style="width:25%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d24106e76">Object</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d24106e79">Valid From</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d24106e82">Valid Thru</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d24106e85">Configuration</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d24106e76 ">KPI Definition</td>

                <td data-label="Valid From" class="slds-cell-wrap" style="vertical-align:top;" headers="d24106e79 ">—</td>

                <td data-label="Valid Thru" class="slds-cell-wrap" style="vertical-align:top;" headers="d24106e82 ">—</td>

                <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d24106e85 ">
                  <ul>
                    <li>Editable</li>

                    <li>BOM Scope = Product</li>

                    <li>Time Scope = Complete</li>

                    <li>Object Scope = Promotion Tactic</li>

                    <li>Object Scope = Promotion Tactic</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d24106e76 ">Sales Org</td>

                <td data-label="Valid From" class="slds-cell-wrap" style="vertical-align:top;" headers="d24106e79 ">—</td>

                <td data-label="Valid Thru" class="slds-cell-wrap" style="vertical-align:top;" headers="d24106e82 ">—</td>

                <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d24106e85 ">Enable Tactic Condition Creation = Yes</td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d24106e76 ">Promotion Template</td>

                <td data-label="Valid From" class="slds-cell-wrap" style="vertical-align:top;" headers="d24106e79 ">—</td>

                <td data-label="Valid Thru" class="slds-cell-wrap" style="vertical-align:top;" headers="d24106e82 ">—</td>

                <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d24106e85 ">Enable Condition Creation = Yes</td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d24106e76 ">Promotion</td>

                <td data-label="Valid From" class="slds-cell-wrap" style="vertical-align:top;" headers="d24106e79 ">Oct 01, 2019</td>

                <td data-label="Valid Thru" class="slds-cell-wrap" style="vertical-align:top;" headers="d24106e82 ">Oct 31, 2019</td>

                <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d24106e85 ">
                  <p>Based on the promotion template with this configuration:</p>
                  <ul>
                    <li>Available Product Level = Category, Brand</li>
                    <li>KPI Set with the KPI Definition </li>
                    <li>Calculation Mode = Writeback</li>
                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d24106e76 ">Tactic (assigned to the promotion)</td>

                <td data-label="Valid From" class="slds-cell-wrap" style="vertical-align:top;" headers="d24106e79 ">Oct 07, 2019</td>

                <td data-label="Valid Thru" class="slds-cell-wrap" style="vertical-align:top;" headers="d24106e82 ">Oct 20, 2019</td>

                <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d24106e85 ">
                  <p>Based on the tactic template with this configuration:</p>
                  <ul>
                    <li>Enable Condition Creation = Yes </li>
                    <li>Condition Creation Definition Level = Tactic Template </li>
                    <li>Condition Source KPI = KPI Definition </li>
                    <li>Condition Product Group Level = Category </li>
                    <li>Condition Change Rule = Update</li>
                  </ul>
                  <p style="margin-bottom:0;">Also, Condition Maintenance (tactic) = Upsert</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d24106e76 ">Products (assigned to the promotion)</td>

                <td data-label="Valid From" class="slds-cell-wrap" style="vertical-align:top;" headers="d24106e79 ">—</td>

                <td data-label="Valid Thru" class="slds-cell-wrap" style="vertical-align:top;" headers="d24106e82 ">—</td>

                <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d24106e85 ">
                  <ul>
                    <li>Total value of the products assigned to Beverages = 100</li>

                    <li>Total value of the products assigned to Snacks = 25</li>

                  </ul>
                </td>

              </tr>
            </tbody>
          </table>

1. Creating Conditions: When this promotion is created with all the related information, the system creates two tactic product condition records—one for Beverages and the other for Snacks. As the time scope is Complete, the timeframe for both these conditions is the tactic timeframe (Oct 07 - Oct 20) and the corresponding values are 100 and 50 respectively. After creation, the version of the tactic product condition is set to 1.
2. Updating Conditions: After condition creation, if the total value for Beverages is updated to 25, the value of the existing condition is updated to 25 and the version is set to 2 (incremented by one).
3. Deleting Conditions: After the update, when the Condition Maintenance (tactic) option is set to Delete, the status of the existing condition is set to Deleted and the version is set to 3 (incremented by one).

![Condition Creation with Time Constraint (Condition Change Rule = Finish)](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_example.png)

Condition Creation with Time Constraint (Condition Change Rule = Finish)

Consider this data for Customer PQR:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:25%">
              <col style="width:25%">
              <col style="width:25%">
              <col style="width:25%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d24106e271">Object</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d24106e274">Valid From</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d24106e277">Valid Thru</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d24106e280">Configuration</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d24106e271 ">KPI Definition</td>

                <td data-label="Valid From" class="slds-cell-wrap" style="vertical-align:top;" headers="d24106e274 ">—</td>

                <td data-label="Valid Thru" class="slds-cell-wrap" style="vertical-align:top;" headers="d24106e277 ">—</td>

                <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d24106e280 ">
                  <ul>
                    <li>Editable</li>

                    <li>BOM Scope = Product</li>

                    <li>Time Scope = Complete</li>

                    <li>Object Scope = Promotion Tactic</li>

                    <li>Edit Mode = Total</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d24106e271 ">Sales Org</td>

                <td data-label="Valid From" class="slds-cell-wrap" style="vertical-align:top;" headers="d24106e274 ">—</td>

                <td data-label="Valid Thru" class="slds-cell-wrap" style="vertical-align:top;" headers="d24106e277 ">—</td>

                <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d24106e280 ">Enable Tactic Condition Creation = Yes</td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d24106e271 ">Promotion Template</td>

                <td data-label="Valid From" class="slds-cell-wrap" style="vertical-align:top;" headers="d24106e274 ">—</td>

                <td data-label="Valid Thru" class="slds-cell-wrap" style="vertical-align:top;" headers="d24106e277 ">—</td>

                <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d24106e280 ">Enable Condition Creation = Yes</td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d24106e271 ">Promotion</td>

                <td data-label="Valid From" class="slds-cell-wrap" style="vertical-align:top;" headers="d24106e274 ">Oct 01, 2019</td>

                <td data-label="Valid Thru" class="slds-cell-wrap" style="vertical-align:top;" headers="d24106e277 ">Oct 31, 2019</td>

                <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d24106e280 ">
                  <p>Based on the promotion template with this configuration:</p>
                  <ul>
                    <li>Available Product Level = Category, Brand</li>
                    <li>KPI Set with the KPI Definition </li>
                    <li>Calculation Mode = Writeback</li>
                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d24106e271 ">Tactic (assigned to the promotion)</td>

                <td data-label="Valid From" class="slds-cell-wrap" style="vertical-align:top;" headers="d24106e274 ">Oct 07, 2019</td>

                <td data-label="Valid Thru" class="slds-cell-wrap" style="vertical-align:top;" headers="d24106e277 ">Oct 20, 2019</td>

                <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d24106e280 ">
                  <p>Based on the tactic template with this configuration:</p>
                  <ul>
                    <li>Enable Condition Creation = Yes</li>
                    <li>Condition Creation Definition Level = Tactic</li>
                  </ul>
                  <p style="margin-bottom:0;">Also, Condition Maintenance (tactic) = Upsert</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d24106e271 ">Tactic Condition Creation Definition (TCCD record created for the tactic)</td>

                <td data-label="Valid From" class="slds-cell-wrap" style="vertical-align:top;" headers="d24106e274 ">—</td>

                <td data-label="Valid Thru" class="slds-cell-wrap" style="vertical-align:top;" headers="d24106e277 ">—</td>

                <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d24106e280 ">
                  <ul>
                    <li>Source KPI Definition = KPI defined earlier</li>

                    <li>Measure Code = ABCD</li>

                    <li>Product Level = Category</li>

                    <li>Change Rule = Finish</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d24106e271 ">Products (assigned to the promotion)</td>

                <td data-label="Valid From" class="slds-cell-wrap" style="vertical-align:top;" headers="d24106e274 ">—</td>

                <td data-label="Valid Thru" class="slds-cell-wrap" style="vertical-align:top;" headers="d24106e277 ">—</td>

                <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d24106e280 ">
                  <ul>
                    <li>Total value of the products assigned to Beverages = 20 </li>

                    <li>Total value of the products assigned to Snacks = 40</li>

                  </ul>
                </td>

              </tr>
            </tbody>
          </table>

1. Creating Conditions: When this promotion is created with all the related information, the system creates two tactic product condition records with measure code ABCD—one for Beverages and the other for Snacks. For each of these scenarios, current date is the date when the nightly batch is launched.
    - Case 1: Current date is Oct 08, 2019. Here, the timeframe for both the conditions is Oct 09, 2019 - Oct 20, 2019. Value of the condition related to Beverages is 20 and value of the condition related to Snacks is 40. As running conditions exist, the Valid From of both the conditions is set to tomorrow.
    - Case 2: Current date is Oct 05, 2019. Here, the condition timeframe is equal to the tactic timeframe as the time scope is Complete. Value of the condition related to Beverages is 20 and the one related to Snacks is 40.
2. Updating Conditions: After creation, if promotion is updated, then the corresponding conditions are updated accordingly. If the total value for Beverages is 25, here’s how the corresponding conditions are updated:
    - Case 1: Current date is Oct 10, 2019. Here, the existing condition is ended today (Valid Thru = Oct 10, 2019). A new condition is created with the timeframe as Oct 11, 2019 – Oct 20, 2019. The value of this condition is updated to 25 and the version is incremented by one.
    - Case 2: Current date is Oct 05, 2019. Here, the existing condition is updated with the new value as 25 and the version is incremented by one.
3. Deleting Conditions: For the same promotion, if the Condition Maintenance mode of the tactic is set to Delete, then the corresponding conditions are updated accordingly.
    - Case 1: Current date is Oct 11, 2019. Here, the existing condition is ended today (Valid thru = Oct 11, 2019) and the version is incremented by one. No new conditions are created.
    - Case 2: Current date is Oct 05, 2019. Here, the existing condition is updated and the status is set to Deleted. And, the version is set to increment by one as the record is updated.

![Condition Creation Based on Product Assortments](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_example.png)

Condition Creation Based on Product Assortments

Consider the following data for Customer XYZ:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:18.58736059479554%">
              <col style="width:20.260223048327138%">
              <col style="width:22.490706319702603%">
              <col style="width:38.66171003717472%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d24106e505">Object</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d24106e508">Valid From</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d24106e511">Valid Thru</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d24106e514">Configuration</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d24106e505 ">KPI Definition</td>

                <td data-label="Valid From" class="slds-cell-wrap" style="vertical-align:top;" headers="d24106e508 ">—</td>

                <td data-label="Valid Thru" class="slds-cell-wrap" style="vertical-align:top;" headers="d24106e511 ">—</td>

                <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d24106e514 ">
                  <ul>
                    <li>Editable</li>

                    <li>BOM Scope = Product</li>

                    <li>Time Scope = Complete</li>

                    <li>Object Scope = Promotion Tactic</li>

                    <li>Edit Mode = Total</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d24106e505 ">Sales org</td>

                <td data-label="Valid From" class="slds-cell-wrap" style="vertical-align:top;" headers="d24106e508 ">—</td>

                <td data-label="Valid Thru" class="slds-cell-wrap" style="vertical-align:top;" headers="d24106e511 ">—</td>

                <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d24106e514 ">
                  <ul>
                    <li>Enable Tactic Condition Creation = Yes </li>

                    <li>Account Product List Type = Time Dependent</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d24106e505 ">Promotion Template</td>

                <td data-label="Valid From" class="slds-cell-wrap" style="vertical-align:top;" headers="d24106e508 ">—</td>

                <td data-label="Valid Thru" class="slds-cell-wrap" style="vertical-align:top;" headers="d24106e511 ">—</td>

                <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d24106e514 ">Enable Condition Creation = Yes</td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d24106e505 ">Promotion</td>

                <td data-label="Valid From" class="slds-cell-wrap" style="vertical-align:top;" headers="d24106e508 ">Sep 01, 2019</td>

                <td data-label="Valid Thru" class="slds-cell-wrap" style="vertical-align:top;" headers="d24106e511 ">Sep 30, 2019</td>

                <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d24106e514 ">
                  <p>Based on the promotion template with this configuration:</p>
                  <ul>
                    <li>Consider Account Product List = Yes</li>
                    <li>KPI Set with the KPI Definition </li>
                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d24106e505 ">Tactic</td>

                <td data-label="Valid From" class="slds-cell-wrap" style="vertical-align:top;" headers="d24106e508 ">Sep 01, 2019 </td>

                <td data-label="Valid Thru" class="slds-cell-wrap" style="vertical-align:top;" headers="d24106e511 ">Sep 30, 2019</td>

                <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d24106e514 ">
                  <p>Based on the tactic template with this configuration:</p>
                  <ul>
                    <li>Enable Condition Creation = Yes</li>
                    <li>Condition Creation Definition Level =Tactic Template</li>
                    <li>Condition Source KPI = KPI Definition</li>
                    <li>Condition Product Group Level = Product</li>
                    <li>Condition Maintenance = Upsert</li>
                  </ul>
                </td>

              </tr>
            </tbody>
          </table>

Consider a product assortment for the same customer with this data:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:20%">
              <col style="width:20%">
              <col style="width:20%">
              <col style="width:20%">
              <col style="width:20%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d24106e665">Customer</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d24106e668">Category</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d24106e671">Products (assigned to the tactic)</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d24106e674">Valid From</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d24106e677">Valid Thru</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Customer" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d24106e665 ">XYZ</td>

                <td data-label="Category" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d24106e668 ">Beverages</td>

                <td data-label="Products (assigned to the tactic)" class="slds-cell-wrap" style="vertical-align:top;" headers="d24106e671 ">A</td>

                <td data-label="Valid From" class="slds-cell-wrap" style="vertical-align:top;" headers="d24106e674 ">Sep 02, 2019</td>

                <td data-label="Valid Thru" class="slds-cell-wrap" style="vertical-align:top;" headers="d24106e677 ">Sep 08, 2019</td>

              </tr>
              <tr class="">
                <td data-label="Products (assigned to the tactic)" class="slds-cell-wrap" style="vertical-align:top;" headers="d24106e671 ">B</td>

                <td data-label="Valid From" class="slds-cell-wrap" style="vertical-align:top;" headers="d24106e674 ">Sep 16, 2019</td>

                <td data-label="Valid Thru" class="slds-cell-wrap" style="vertical-align:top;" headers="d24106e677 ">Sep 29, 2019</td>

              </tr>
            </tbody>
          </table>

The image shows the tactic timeframe and the timeframe of the products that are assigned to the promotion.

![Tactic timeframe](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/consumer_goods_trade_promo/images/tpm_24.2_tactic_timeframe.png)

Case 1: When the Condition Change Rule is set to Update, two new conditions are created—one for Product A and the other for Product B. The conditions timeframe is the same as that of the validity of the corresponding product because the product is relevant for the promotion only on the dates specified in the product assortment.

Case 2: When the Condition Change Rule is set to Finish and the current date is within the tactic timeframe, a new condition is created on Product B:

- If the current date is Sep 11, 2019, then a condition is created for Product B and the timeframe is the same as the Product B timeframe.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)
    
    Note A condition timeframe is dependent on the relevant product assortment timeframe and time scope of the corresponding tactic. No conditions are created for products for which the relevant condition timeframe is in the past. So, no conditions are created for Product A.
- If the current date lies within the Product B timeframe, then the condition is created starting with the day after the current date and the Valid Thru of the condition = Valid Thru of the Product B timeframe.

![ Condition Creation for standard and BOM products with respect to BOM Scope and Product
Level of the Source KPI Definition](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_example.png)

Condition Creation for standard and BOM products with respect to BOM Scope and Product Level of the Source KPI Definition

Consider the following data for Customer ABC:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:25%">
              <col style="width:25%">
              <col style="width:25%">
              <col style="width:25%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d24106e768">Object</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d24106e771">Valid From</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d24106e774">Valid Thru</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d24106e777">Configuration</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d24106e768 ">KPI Definition</td>

                <td data-label="Valid From" class="slds-cell-wrap" style="vertical-align:top;" headers="d24106e771 ">—</td>

                <td data-label="Valid Thru" class="slds-cell-wrap" style="vertical-align:top;" headers="d24106e774 ">—</td>

                <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d24106e777 ">
                  <ul>
                    <li>Editable</li>

                    <li>BOM Scope = Product and Component </li>

                    <li>Time Scope = Complete </li>

                    <li>Object Scope = Promotion Tactic </li>

                    <li>Edit Mode = Total</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d24106e768 ">Sales Org</td>

                <td data-label="Valid From" class="slds-cell-wrap" style="vertical-align:top;" headers="d24106e771 ">—</td>

                <td data-label="Valid Thru" class="slds-cell-wrap" style="vertical-align:top;" headers="d24106e774 ">—</td>

                <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d24106e777 ">Enable Tactic Condition Creation = Yes</td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d24106e768 ">Promotion Template</td>

                <td data-label="Valid From" class="slds-cell-wrap" style="vertical-align:top;" headers="d24106e771 ">—</td>

                <td data-label="Valid Thru" class="slds-cell-wrap" style="vertical-align:top;" headers="d24106e774 ">—</td>

                <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d24106e777 ">Enable Condition Creation = Yes</td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d24106e768 ">Promotion</td>

                <td data-label="Valid From" class="slds-cell-wrap" style="vertical-align:top;" headers="d24106e771 ">Oct 01, 2021</td>

                <td data-label="Valid Thru" class="slds-cell-wrap" style="vertical-align:top;" headers="d24106e774 ">Oct 31, 2021</td>

                <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d24106e777 ">
                  <p>Based on the promotion template with this configuration:</p>
                  <ul>
                    <li>Available Product Level = Category, Brand </li>
                    <li>KPI Set with the KPI Definition </li>
                    <li>Calculation Mode = Writeback</li>
                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d24106e768 ">Tactic (assigned to the promotion)</td>

                <td data-label="Valid From" class="slds-cell-wrap" style="vertical-align:top;" headers="d24106e771 ">Oct 07, 2021</td>

                <td data-label="Valid Thru" class="slds-cell-wrap" style="vertical-align:top;" headers="d24106e774 ">Oct 20, 2021</td>

                <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d24106e777 ">
                  <p>Based on the tactic template with this configuration:</p>
                  <ul>
                    <li>Enable Condition Creation = Yes</li>
                    <li>Condition Creation Definition Level = Tactic</li>
                  </ul>
                  <p style="margin-bottom:0;">Also, Condition Maintenance (tactic) = Upsert</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d24106e768 ">Tactic Condition Creation Definition (TCCD record created for the tactic)</td>

                <td data-label="Valid From" class="slds-cell-wrap" style="vertical-align:top;" headers="d24106e771 ">—</td>

                <td data-label="Valid Thru" class="slds-cell-wrap" style="vertical-align:top;" headers="d24106e774 ">—</td>

                <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d24106e777 ">
                  <ul>
                    <li>Source KPI Definition = KPI Definition </li>

                    <li>Product Level = Product for Case 1 and Component for Case 2</li>

                    <li>Change Rule = Update</li>

                  </ul>
                </td>

              </tr>
            </tbody>
          </table>

Consider these products assigned to the promotion:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d24106e940">Category</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d24106e943">Products</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d24106e946">Total Value</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Category" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d24106e940 ">Snacks</td>

                <td data-label="Products" class="slds-cell-wrap" style="vertical-align:top;" headers="d24106e943 ">Snacks Chocolate 6*128 (BOM Header)</td>

                <td data-label="Total Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d24106e946 ">15</td>

              </tr>
              <tr class="">
                <td data-label="Products" class="slds-cell-wrap" style="vertical-align:top;" headers="d24106e943 ">Lopples Chocolate Wafers (BOM Component 1)</td>

                <td data-label="Total Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d24106e946 ">10</td>

              </tr>
              <tr class="">
                <td data-label="Products" class="slds-cell-wrap" style="vertical-align:top;" headers="d24106e943 ">Upples Chocolate Coconut (BOM Component 2)</td>

                <td data-label="Total Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d24106e946 ">5</td>

              </tr>
              <tr class="">
                <td data-label="Products" class="slds-cell-wrap" style="vertical-align:top;" headers="d24106e943 ">Upples Chocolate Wafers (Standard Product)</td>

                <td data-label="Total Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d24106e946 ">20</td>

              </tr>
            </tbody>
          </table>

Case 1: BOM Scope = Product and Component and Product Level = Product

1. Creating Conditions: As the product level for creating condition is set to Product, the system creates tactic product condition records at Product level for standard and BOM header products, but not for BOM components. Here, the system creates only two tactic product condition records—one for the BOM header (Snacks Chocolate 6\*128) and the other for the standard product (Upples Chocolate Wafers). As the time scope is Complete, the timeframe for both these conditions is the tactic timeframe (Oct 07 - Oct 20) and the corresponding values are 15 and 20 respectively. After condition creation, the version of the tactic product condition is set to 1.
2. Updating Conditions: After condition creation, if the total value for Snacks Chocolate 6\*128 is updated to 20, the value of the existing condition is updated to 20 and the version is set to 2 (incremented by one).
3. Deleting Conditions: After the update, if the Condition Maintenance (tactic) option is set to Delete, the status of the existing condition is set to Deleted and the version is set to 3 (incremented by one).

Case 2: BOM Scope = Product and Component and Product Level = Component

1. Creating Conditions: As the product level for creating condition is set to Component, the system creates tactic product conditions for standard products and BOM components, but not for BOM headers. In this case, the system creates three tactic product condition records—one for the BOM component 1 (Lopples Chocolate Wafers), one for the BOM component 2 (Upples Chocolate Coconut), and one for the standard product (Upples Chocolate Wafers). As the time scope is Complete, the timeframe for all these conditions is the tactic timeframe (Oct 07 - Oct 20) and the corresponding values are 10, 5, and 20 respectively. After condition creation, the version of the tactic product condition is set to 1.
2. Updating Conditions: After condition creation, if the total value for Snacks Chocolate 6\*128 is updated to 15, the value of the existing condition is updated to 15 and the version is set to 2 (incremented by one).
3. Deleting Conditions: After the update, if the Condition Maintenance (tactic) option is set to Delete, the status of the existing condition is set to Deleted and the version is set to 3 (incremented by one).
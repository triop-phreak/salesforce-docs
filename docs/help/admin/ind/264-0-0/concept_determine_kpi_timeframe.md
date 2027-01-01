---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9af00cc39818f85fba04c14e69cfd9406113e5655afa4520766928427f099177
title: Understanding How KPI Timeframe is Determined
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/concept_determine_kpi_timeframe.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.concept_determine_kpi_timeframe.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f6a6b532a89f904c715c90261e279c887b686b77b103d379cad35bea984103e1
description: The time frame of a KPI is determined based on the object scope and time scope of the KPI.
products:
  - Consumer Goods
release: "264"
---
# Understanding How KPI Timeframe is Determined

The time frame of a KPI is determined based on the object scope and time scope of the KPI.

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

Object scope defines the purpose of a KPI. Here are the possible object scopes.

- Promotion
- Promotion Tactic
- Claim Tactic
- Funding
- Account

Time scope defines the timeframe relevant for a KPI calculation. Here are the possible time scopes.

- Complete
- Shipment
- In-store
- Order
- Custom 1
- Custom 2

Here’s how KPI timeframe is determined based on object and time scope:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:25%">
        <col style="width:25%">
        <col style="width:25%">
        <col style="width:25%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8735e118">Object Scope</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8735e121">Time Scope</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8735e124">Date From</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8735e127">Date Thru</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Object Scope" class="slds-cell-wrap" rowspan="6" style="vertical-align:top;" headers="d8735e118 ">Promotion</td>

          <td data-label="Time Scope" class="slds-cell-wrap" style="vertical-align:top;" headers="d8735e121 ">Shipment</td>

          <td data-label="Date From" class="slds-cell-wrap" style="vertical-align:top;" headers="d8735e124 ">Shipment Date From of Promotion</td>

          <td data-label="Date Thru" class="slds-cell-wrap" style="vertical-align:top;" headers="d8735e127 ">Shipment Date Thru of Promotion</td>

        </tr>
        <tr class="">
          <td data-label="Time Scope" class="slds-cell-wrap" style="vertical-align:top;" headers="d8735e121 ">In-store</td>

          <td data-label="Date From" class="slds-cell-wrap" style="vertical-align:top;" headers="d8735e124 ">Instore Date From of Promotion</td>

          <td data-label="Date Thru" class="slds-cell-wrap" style="vertical-align:top;" headers="d8735e127 ">Instore Date Thru of Promotion</td>

        </tr>
        <tr class="">
          <td data-label="Time Scope" class="slds-cell-wrap" style="vertical-align:top;" headers="d8735e121 ">Order</td>

          <td data-label="Date From" class="slds-cell-wrap" style="vertical-align:top;" headers="d8735e124 ">Order Date From of Promotion</td>

          <td data-label="Date Thru" class="slds-cell-wrap" style="vertical-align:top;" headers="d8735e127 ">Order Date Thru of Promotion</td>

        </tr>
        <tr class="">
          <td data-label="Time Scope" class="slds-cell-wrap" style="vertical-align:top;" headers="d8735e121 ">Complete</td>

          <td data-label="Date From" class="slds-cell-wrap" style="vertical-align:top;" headers="d8735e124 ">Date From of Promotion</td>

          <td data-label="Date Thru" class="slds-cell-wrap" style="vertical-align:top;" headers="d8735e127 ">Date Thru of Promotion</td>

        </tr>
        <tr class="">
          <td data-label="Time Scope" class="slds-cell-wrap" style="vertical-align:top;" headers="d8735e121 ">Custom 1</td>

          <td data-label="Date From" class="slds-cell-wrap" style="vertical-align:top;" headers="d8735e124 ">Custom 1 Date From of Promotion</td>

          <td data-label="Date Thru" class="slds-cell-wrap" style="vertical-align:top;" headers="d8735e127 ">Custom 1 Date Thru of Promotion</td>

        </tr>
        <tr class="">
          <td data-label="Time Scope" class="slds-cell-wrap" style="vertical-align:top;" headers="d8735e121 ">Custom 2</td>

          <td data-label="Date From" class="slds-cell-wrap" style="vertical-align:top;" headers="d8735e124 ">Custom 2 Date From of Promotion</td>

          <td data-label="Date Thru" class="slds-cell-wrap" style="vertical-align:top;" headers="d8735e127 ">Custom 2 Date Thru of Promotion</td>

        </tr>
        <tr class="">
          <td data-label="Object Scope" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d8735e118 ">Promotion Tactic</td>

          <td data-label="Time Scope" class="slds-cell-wrap" style="vertical-align:top;" headers="d8735e121 ">Shipment</td>

          <td data-label="Date From" class="slds-cell-wrap" style="vertical-align:top;" headers="d8735e124 ">Shipment Date From of Tactic</td>

          <td data-label="Date Thru" class="slds-cell-wrap" style="vertical-align:top;" headers="d8735e127 ">Shipment Date Thru of Tactic</td>

        </tr>
        <tr class="">
          <td data-label="Time Scope" class="slds-cell-wrap" style="vertical-align:top;" headers="d8735e121 ">In-store</td>

          <td data-label="Date From" class="slds-cell-wrap" style="vertical-align:top;" headers="d8735e124 ">Instore Date From of Tactic</td>

          <td data-label="Date Thru" class="slds-cell-wrap" style="vertical-align:top;" headers="d8735e127 ">Instore Date Thru of Tactic</td>

        </tr>
        <tr class="">
          <td data-label="Time Scope" class="slds-cell-wrap" style="vertical-align:top;" headers="d8735e121 ">Complete</td>

          <td data-label="Date From" class="slds-cell-wrap" style="vertical-align:top;" headers="d8735e124 ">Date From of Tactic</td>

          <td data-label="Date Thru" class="slds-cell-wrap" style="vertical-align:top;" headers="d8735e127 ">Date Thru of Tactic</td>

        </tr>
        <tr class="">
          <td data-label="Time Scope" class="slds-cell-wrap" style="vertical-align:top;" headers="d8735e121 ">Custom 1</td>

          <td data-label="Date From" class="slds-cell-wrap" style="vertical-align:top;" headers="d8735e124 ">Custom 1 Date From of Tactic</td>

          <td data-label="Date Thru" class="slds-cell-wrap" style="vertical-align:top;" headers="d8735e127 ">Custom 1 Date Thru of Tactic</td>

        </tr>
        <tr class="">
          <td data-label="Time Scope" class="slds-cell-wrap" style="vertical-align:top;" headers="d8735e121 ">Custom 2</td>

          <td data-label="Date From" class="slds-cell-wrap" style="vertical-align:top;" headers="d8735e124 ">Custom 2 Date From of Tactic</td>

          <td data-label="Date Thru" class="slds-cell-wrap" style="vertical-align:top;" headers="d8735e127 ">Custom 2 Date Thru of Tactic</td>

        </tr>
        <tr class="">
          <td data-label="Object Scope" class="slds-cell-wrap" style="vertical-align:top;" headers="d8735e118 ">Account</td>

          <td data-label="Time Scope" class="slds-cell-wrap" style="vertical-align:top;" headers="d8735e121 ">Complete</td>

          <td data-label="Date From" class="slds-cell-wrap" style="vertical-align:top;" headers="d8735e124 ">Date From of Account Plan</td>

          <td data-label="Date Thru" class="slds-cell-wrap" style="vertical-align:top;" headers="d8735e127 ">Date Thru of Account Plan</td>

        </tr>
        <tr class="">
          <td data-label="Object Scope" class="slds-cell-wrap" style="vertical-align:top;" headers="d8735e118 ">Claim Tactic</td>

          <td data-label="Time Scope" class="slds-cell-wrap" style="vertical-align:top;" headers="d8735e121 ">Complete</td>

          <td data-label="Date From" class="slds-cell-wrap" style="vertical-align:top;" headers="d8735e124 ">Date From of Claim Tactic</td>

          <td data-label="Date Thru" class="slds-cell-wrap" style="vertical-align:top;" headers="d8735e127 ">Date Thru of Claim Tactic</td>

        </tr>
        <tr class="">
          <td data-label="Object Scope" class="slds-cell-wrap" style="vertical-align:top;" headers="d8735e118 ">Funding</td>

          <td data-label="Time Scope" class="slds-cell-wrap" style="vertical-align:top;" headers="d8735e121 ">Complete</td>

          <td data-label="Date From" class="slds-cell-wrap" style="vertical-align:top;" headers="d8735e124 ">Date From of Fund</td>

          <td data-label="Date Thru" class="slds-cell-wrap" style="vertical-align:top;" headers="d8735e127 ">Date Thru of Fund</td>

        </tr>
      </tbody>
    </table>

A week or month is considered if at least one day of the week or month falls within the timeframe. The values of the KPIs can be edited, calculated, and distributed only for the determined timeframe and the cells that fall outside the timeframe are grayed out.

The calculation results for a KPI are dependent on the configuration of the time scope consideration settings for a sales org. By default, time scope consideration is enabled. But, you can disable it using Custom Settings.

When time scope consideration is enabled, the system considers the object and time scopes defined in the KPI definitions during promotion calculations. But, when it’s disabled, the system internally sets the promotion and tactic time ranges, which isn’t the time scope, to the complete time range of the corresponding promotion.

![1](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_example.png)

1

Here’s a configuration for a Calculated KPI.

- Merge Rule: Sum
- Aggregation Rule: Sum
- Total Calculation Rule: Sum
- Object Scope: Promotion
- Time Scope: Instore
- Measure: ()=>{return 30;}

Here’s the timeframe for a promotion.![Sample promotion timeframe](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/consumer_goods_trade_promo/images/determine_kpi_timeframe.png)

Here’s how the KPI value is calculated.

- The weekly value at the product level is calculated by applying the formula ()=>{return 30;}.
- The total value at the product level is calculated by applying the total calculation rule of the KPI to the weekly values.
- The total values at the higher levels of hierarchy are calculated by applying aggregation rule of the KPI to the total values at lower levels.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)

Note

Across time hierarchy, the system distributes the changed total values across only those weeks that have at least one day of the week as part of the time scope of the KPI definition. As the time scope of the selected KPI definition doesn’t have a single day in Week 18, values of this week can’t be calculated. (as shown as the grayed out column in the image).

The image shows the values after calculation:

![Values after calculation](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/consumer_goods_trade_promo/images/determine_kpi_timeframe_post_calculation.png)

![2](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_example.png)

2

Here’s a configuration for an Editable KPI.

- Distribution Order: Time -> Planning Hierarchy
- Distribution Type (Time): Equal
- Distribution Type (Planning Hierarchy): Copy
- Edit Mode: Total
- Aggregation Rule: Sum
- Total Calculation Rule: Sum
- Object Scope: Promotion Tactic
- Time Scope: Shipment

Here’s the timeframe for a promotion.

![Sample promotion timeframe](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/consumer_goods_trade_promo/images/determine_kpi_timeframe2.png)

The manual input for Tactic 1 and Tactic 2 total is 500. Here’s how the values are distributed.

- To ensure equal distribution across weeks, a factor is calculated by dividing the manual input with the total number of days in the shipment timeframe. This factor is then multiplied with the number of days in the week to calculate the weekly values of a tactic.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)
    
    Note Across time hierarchy, the system distributes the changed total values across only those weeks that have at least one day of the week as part of the time scope of the KPI definition. So, as the time scope of the selected KPI definition doesn’t have a single day in Week 9, values of this week can’t be distributed (as shown as the grayed out column in the image).
- As the distribution across planning hierarchy is Copy, the distributed weekly values at the tactic level are copied to the corresponding weeks for each product included in the tactic.
- The total value at the product level is calculated by applying the total calculation rule of the KPI to the weekly values.
- The total values at the higher levels of hierarchy (Tactic) are calculated by applying aggregation rule of the KPI to the total values at lower levels.

The image shows the values after distribution.

![Values after distribution](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/consumer_goods_trade_promo/images/determine_kpi_timeframe_post_distribution.png)
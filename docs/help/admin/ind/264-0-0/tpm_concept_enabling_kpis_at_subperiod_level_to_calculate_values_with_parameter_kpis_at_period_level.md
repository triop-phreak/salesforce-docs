---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aa0cf75a1e69087748182304f861d07a7314a3ade4873a02b07fdc272018ff21
title: "Example: Calculating KPIs of Subperiod Time Granularity"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_concept_enabling_kpis_at_subperiod_level_to_calculate_values_with_parameter_kpis_at_period_level.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_concept_enabling_kpis_at_subperiod_level_to_calculate_values_with_parameter_kpis_at_period_level.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9f28d0fca9999b56f4c1dd3be405524b48d2cb2d97a4a516c418f1b110363e8c
description: This example shows how a calculated or editable calculated KPI of time granularity subperiod is calculated when KPIs with time granularity period are included in the KPI formula.
products:
  - Consumer Goods
release: "264"
---
# Example: Calculating KPIs of Subperiod Time Granularity

This example shows how a calculated or editable calculated KPI of time granularity subperiod is calculated when KPIs with time granularity period are included in the KPI formula.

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

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_example.png)

Example The image shows the available data.

![Enable KPIs at subperiod level](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/consumer_goods_trade_promo/images/tpm_15_enable_kpis_at_subperiod_level.png)

Two different time frames—Promotion and Shipment—are spread across 3 weeks. The data includes two editable KPIs, Shipment Profile and Promotion Volume, that are used to calculate the values of the other KPIs. Shipment Profile is a percentage value that is split across the 3 weeks: 50% in Week 1, 30% in Week 2, and 20% in Week 3. Promotion Volume is the sum of values for all the weeks in the promotion time frame. The third week has a manual input of 12,000.The final promotion volume is 12,000. Both editable KPIs are used to calculate the value of the Sell in Increment KPI.

Based on the time frame, promotion volume, price, weekday share profile, and the percentage of the shipment profile, these parameters are calculated:

- Sell in Revenue
- Sell in Base
- Sell in Increment
- Sell in Volume

The Sell in Revenue KPI uses a subperiod time granularity and is calculated using period time granularity KPIs. The Sell In Revenue (Calc) KPI time frame is Shipment, and the time frame for the Sell in Base (Read), Sell in Increment (Calc), and Sell in Volume (Calc) KPIs is Promotion.

Based on the overlapping time frames and each week’s price value, this time frame includes six subperiods.

- Subperiod 1: Day 1 - Day 2
- Subperiod 2: Day 3 - Day 4
- Subperiod 3: Day 5 - Day 7
- Subperiod 4: Day 8 - Day 10
- Subperiod 5: Day 11 - Day 14
- Subperiod 6: Day 15 - Day 21

Let’s look at the calculation in combinations.

![Set 1: Value Type = Money, Time Frame = Shipment, Parameter = Sell in Revenue
(Calc)](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_example.png)

Set 1: Value Type = Money, Time Frame = Shipment, Parameter = Sell in Revenue (Calc)

For this set, here’s how the subperiod values are calculated.

- Because the Shipment time frame starts on Day 3, subperiod 1 is empty.
- The value of each subperiod is calculated as:
    
    (value of Sell in Volume KPI for the corresponding week) × (value of the weekday share of the subperiod) / (value of the weekday share of the corresponding week that the KPI (of time granularity period) time frame applies to) × (price for the corresponding subperiod)
    
    Based on this formula, here’s how the value of the Sell in Revenue KPI for each subperiod is calculated.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <colgroup>
                  <col style="width:50%">
                  <col style="width:50%">
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d70236e115">Subperiod</th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d70236e117">Value</th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Subperiod" class="slds-cell-wrap" style="vertical-align:top;" headers="d70236e115 ">2</td>
                    <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d70236e117 ">
                      <p>5,431.10 × (10 + 20) / (10 + 20 + 20 + 10 + 10) × 1 (Money, Time Scope)</p>
                      <p>= 5,431.10 × (30 / 70) × 1 (Shipment, Parameter)</p>
                      <p style="margin-bottom:0;">= 2,327.61 (Sell in Revenue)</p>
                    </td>
                  </tr>
                  <tr class="">
                    <td data-label="Subperiod" class="slds-cell-wrap" style="vertical-align:top;" headers="d70236e115 ">3</td>
                    <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d70236e117 ">
                      <p>= 5,431.10 × (20 + 10 + 10) / (10 + 20 + 20 + 10 + 10) × 2 (Money, Time
                        Scope)</p>
                      <p>= 5,431.10 × (40 / 70) × 2 (Shipment, Parameter)</p>
                      <p style="margin-bottom:0;">= 6,206.97 (Sell in Revenue)</p>
                    </td>
                  </tr>
                  <tr class="">
                    <td data-label="Subperiod" class="slds-cell-wrap" style="vertical-align:top;" headers="d70236e115 ">4</td>
                    <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d70236e117 ">
                      <p>= 3,987.14 × (10 + 20 + 10) / (10 + 20 + 10 + 20 + 20 + 10 + 10) × 2 (Money,
                        Time Scope)</p>
                      <p>= 3,987.14 × (40 / 100) × 2 (Shipment, Parameter)</p>
                      <p style="margin-bottom:0;">= 3,189.71 (Sell in Revenue)</p>
                    </td>
                  </tr>
                  <tr class="">
                    <td data-label="Subperiod" class="slds-cell-wrap" style="vertical-align:top;" headers="d70236e115 ">5</td>
                    <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d70236e117 ">
                      <p>= 3,987.14 × (20 + 20 + 10 + 10) / (10 + 20 + 10 + 20 + 20 + 10 + 10) × 1
                        (Money, Time Scope)</p>
                      <p>= 3,987.14 × (60 / 100) × 1 (Shipment, Parameter)</p>
                      <p style="margin-bottom:0;">= 2,392.28 (Sell in Revenue)</p>
                    </td>
                  </tr>
                  <tr class="">
                    <td data-label="Subperiod" class="slds-cell-wrap" style="vertical-align:top;" headers="d70236e115 ">6</td>
                    <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d70236e117 ">
                      <p>= 2,581.76 × (10 + 20 + 10 + 20 + 20 + 10 + 10) / (10 + 20 + 10 + 20 + 20 +
                        10 + 10) × 1 (Money, Time Scope)</p>
                      <p>= 2,581.76 × (100 / 100) × 1 (Shipment, Parameter)</p>
                      <p style="margin-bottom:0;">= 2,581.76 (Sell in Revenue)</p>
                    </td>
                  </tr>
                </tbody>
              </table>
    
    The value of the Sell in Revenue KPI for each week is the sum of the corresponding subperiods.
    
    - Value of Week 1 = Subperiods 1–3 = 0 + 2,327.61 + 6,206.97 = 8,534.59
    - Value of Week 2 = Subperiods 4–5 = 3,189.71 + 2,392 = 5,582
    - Value of Week 3 = Subperiod 6 = 2,581.76
    
    The total value of the corresponding period is the sum of the final values of all the weeks (8,534.59 + 5,582 + 2,581.76 = 16,698.35).

![Set 2: Value Type = Volume, Time Scope = Shipment, Parameter = Sell in Base
(Read)](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_example.png)

Set 2: Value Type = Volume, Time Scope = Shipment, Parameter = Sell in Base (Read)

For this set, here’s how the subperiod values are calculated.

- Because the Shipment time frame starts on Day 3, subperiod 1 is empty.
- Value of each sub period is calculated as:
    
    (Volume for the corresponding week) × (Value of the weekday share of the sub period) / (Value of the weekday share of the corresponding week for which the KPI (of time granularity period) timeframe is applicable)

Based on this formula, here’s how the value of each subperiod is calculated.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d70236e218">Subperiod</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d70236e221">Value</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Subperiod" class="slds-cell-wrap" style="vertical-align:top;" headers="d70236e218 ">2</td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d70236e221 ">
                  <p>= 1,256 × (10 + 20) / (10 + 20 + 10 + 20 + 20 + 10 + 10)</p>
                  <p>= 1,256 × (30 / 100)</p>
                  <p style="margin-bottom:0;">= 377</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Subperiod" class="slds-cell-wrap" style="vertical-align:top;" headers="d70236e218 ">3</td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d70236e221 ">
                  <p>= 1,256 × (20 + 10 + 10) / (10 + 20 + 10 + 20 + 20 + 10 + 10)</p>
                  <p>= 1,256 × (40 / 100)</p>
                  <p style="margin-bottom:0;">= 502</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Subperiod" class="slds-cell-wrap" style="vertical-align:top;" headers="d70236e218 ">4</td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d70236e221 ">
                  <p>= 1,256 × (10 + 20 + 10) / (10 + 20 + 10 + 20 + 20 + 10 + 10)</p>
                  <p>= 1,256 × (40 / 100)</p>
                  <p style="margin-bottom:0;">= 502</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Subperiod" class="slds-cell-wrap" style="vertical-align:top;" headers="d70236e218 ">5</td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d70236e221 ">
                  <p>= 1,256 × (20 + 20 + 10 + 10) / (10 + 20 + 10 + 20 + 20 + 10 + 10)</p>
                  <p>= 1,256 × (40 / 100)</p>
                  <p style="margin-bottom:0;">= 754</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Subperiod" class="slds-cell-wrap" style="vertical-align:top;" headers="d70236e218 ">6</td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d70236e221 ">
                  <p>= 756 × (10 + 20 + 10 + 20 + 20 + 10 + 10) / (10 + 20 + 10 + 20 + 20 + 10 +
                    10)</p>
                  <p>= 756 × (100 / 100)</p>
                  <p style="margin-bottom:0;">= 756</p>
                </td>

              </tr>
            </tbody>
          </table>

The value of the Sell in Base KPI for each week is the sum of the corresponding subperiods.

- Value of Week 1 = Sub periods 1–3 = 0 + 377 + 502 = 879
- Value of Week 2 = Sub periods 4–5 = 502 + 754= 1,256
- Value of Week 3 = Sub period 6 = 761

The total value of the corresponding period is the sum of the final values of all the weeks (879 + 1,256 + 761 = 2,896).

![Part 3: Value Type = Volume, Time Scope = Shipment, Parameter = Sell in
Increment (Calc)](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_example.png)

Part 3: Value Type = Volume, Time Scope = Shipment, Parameter = Sell in Increment (Calc)

Here’s how the Sell in Increment KPI value for each week is calculated.

- Value for each week is calculated as:
    
    (Difference between the values of the Promotion Volume and Sell in Base for the corresponding week) × (Percentage of shipment profile for the corresponding week)

Based on this formula, here’s how the value of each week is calculated.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:21.008403361344538%">
              <col style="width:78.99159663865547%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d70236e372">Week</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d70236e375">Value</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Week" class="slds-cell-wrap" style="vertical-align:top;" headers="d70236e372 ">1</td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d70236e375 ">
                  <p>= (12,000 - 2,896) × (50 / 100)</p>
                  <p>= 9,103.80 × 0.5</p>
                  <p style="margin-bottom:0;">= 4551.90</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Week" class="slds-cell-wrap" style="vertical-align:top;" headers="d70236e372 ">2</td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d70236e375 ">
                  <p>= (12,000 - 2,896) × (30 / 100)</p>
                  <p>= 9,103.80 × 0.3</p>
                  <p style="margin-bottom:0;">= 2,731.14</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Week" class="slds-cell-wrap" style="vertical-align:top;" headers="d70236e372 ">3</td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d70236e375 ">
                  <p>= (12,000 - 2,896) × (20 / 100)</p>
                  <p>= 9,103.80 × 0.2</p>
                  <p style="margin-bottom:0;">= 1,820.76</p>
                </td>

              </tr>
            </tbody>
          </table>

![Set 4: Value Type = Volume, Parameter = Sell in Volume (Calc)](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_example.png)

Set 4: Value Type = Volume, Parameter = Sell in Volume (Calc)

The Sell in Volume KPI is the sum of Sell In Base and Sell in Increment for the corresponding week. The values are calculated as:

- Value of Week 1 = 879 + 4551.90 = 5,431.10
- Value of Week 2 = 1,256 + 2731.14 = 3,987.14
- Value of Week 3 = 761 + 1820.76 = 2,581.76
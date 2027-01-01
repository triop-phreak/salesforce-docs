---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 395a4000ac258e65bd0dc52c532a857876894671a9aec4f35b3bb2ab57a4bfb3
title: Distribution of Lump Sum Conditions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_concept_distribution_lumpsum_conditions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_concept_distribution_lumpsum_conditions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 138deaec84801cddd4d623493219448b67b17628dc37d20cc737ce3c0c6eef76
description: Lump sum conditions distribute a fixed value across the days in their timeframe using a per-day share, so overlapping conditions can be combined into subperiod values for a promotion.
products:
  - Consumer Goods
release: "264"
---
# Distribution of Lump Sum Conditions

Lump sum conditions distribute a fixed value across the days in their timeframe using a per-day share, so overlapping conditions can be combined into subperiod values for a promotion.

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

To read data for lump sum conditions, the system uses read KPIs that have a value type of either Money or Volume.

The system determines condition values for each day of the requested timeframe using per day share. Per day share is calculated by the formula: Per Day Share = Condition Value / Length of condition timeframe.

The condition value is calculated by multiplying the per day share with the length of the condition timeframe valid for the promotion. The resultant condition value is calculated by adding the values of all the conditions valid for the promotion.

Based on the Dimension Priority and Search Type of condition search rules, the system returns conditions for the accounts and products for which the measure code is the same in the condition search rule and in the condition anchor table.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_example.png)

Example Promotion range: July 09 —July 31

The promotion has two conditions as listed in the table.

     
| Condition | Date From | Date Thru | Condition Value | Length of condition time frame | Per Day Share = Value / Length |
| --- | --- | --- | --- | --- | --- |
| C1 | June 01 | July 15 | 90 | 45 | 90/45 = 2 |
| C2 | July 10 | Aug 08 | 60 | 30 | 60/30 = 2 |

The aggregation rule of the condition search group is Sum.

Based on the promotion timeframe and condition values, the promotion is split into multiple subperiods. Here’s how the value of each subperiod is calculated.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:25%">
              <col style="width:25%">
              <col style="width:25%">
              <col style="width:25%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d66224e130">Subperiod</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d66224e132">Date From</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d66224e134">Date Thru</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d66224e136">Condition Value</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Subperiod" class="slds-cell-wrap" style="vertical-align:top;" headers="d66224e130 ">1</td>
                <td data-label="Date From" class="slds-cell-wrap" style="vertical-align:top;" headers="d66224e132 ">July 09</td>
                <td data-label="Date Thru" class="slds-cell-wrap" style="vertical-align:top;" headers="d66224e134 ">July 09</td>
                <td data-label="Condition Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d66224e136 ">This subperiod has only one day and only C1 is valid. The condition value of
                  this segment = value of C1 = 2.</td>
              </tr>
              <tr class="">
                <td data-label="Subperiod" class="slds-cell-wrap" style="vertical-align:top;" headers="d66224e130 ">2</td>
                <td data-label="Date From" class="slds-cell-wrap" style="vertical-align:top;" headers="d66224e132 ">July 10</td>
                <td data-label="Date Thru" class="slds-cell-wrap" style="vertical-align:top;" headers="d66224e134 ">July 15</td>
                <td data-label="Condition Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d66224e136 ">
                  <p>This subperiod has six days and both C1 and C2 are valid. Here’s how the
                    condition value of this subperiod is calculated:</p>
                  <ul>
                    <li>Per day share of C1 × 6 = 2 × 6 = 12</li>
                    <li>Per day share of C2 × 6 = 2 × 6 = 12</li>
                  </ul>
                  <p style="margin-bottom:0;">The resultant condition value = 12 + 12 = 24.</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Subperiod" class="slds-cell-wrap" style="vertical-align:top;" headers="d66224e130 ">3</td>
                <td data-label="Date From" class="slds-cell-wrap" style="vertical-align:top;" headers="d66224e132 ">July 16</td>
                <td data-label="Date Thru" class="slds-cell-wrap" style="vertical-align:top;" headers="d66224e134 ">July 31</td>
                <td data-label="Condition Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d66224e136 ">This subperiod has 16 days and only C2 is valid. The condition value of this
                  subperiod = per day share of C2 × 16 = 2 × 16 = 32.</td>
              </tr>
            </tbody>
          </table>
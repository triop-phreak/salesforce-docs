---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 333ceec747d5edcaa5d95c905f1f3a6247fd875de6a3951912e40dd57490f14c
title: Inflation Rate Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_inflation_rates.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_inflation_rates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 84ad91087878f8dfc9d01a4d4c1a1ba1187cf17d3f42b708532227501c04f630
description: Before matching scope 3 procurement summary, add any necessary inflation rates.
products:
  - Net Zero
release: "264"
---
# Inflation Rate Records

Before matching scope 3 procurement summary, add any necessary inflation rates.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d46078e70">Permission Set Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d46078e70 ">To enter and modify data:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d46078e70 ">
            <p>Net Zero Cloud Manager</p>
            <p> OR</p>
            <p style="margin-bottom:0;">Net Zero Cloud Admin</p>
          </td>

        </tr>
      </tbody>
    </table>

An inflation rate record represents a single annual inflation rate for a specific year and currency, and is used to convert currencies. Inflation rates inflate or deflate an emissions factor’s total tCO2e per million spent value to the scope 3 procurement summary’s year, enabling the use of procurement emissions factor sets across multiple years.

The inflation rate records’ currency must match the scope 3 procurement summary currency. Inflation rates are required for each year in the years between the scope 3 procurement summary calendar year and the procurement emissions factor set year. If the inflation rates aren’t available, you can’t relate the scope 3 procurement summary to a procurement emissions factor set. When the scope 3 procurement summary and the procurement emissions factor set have the same year, the calculated inflation rate is always 0%.

Inflation rates are provided for the years 2000–2020 for these currencies: USD, EUR, CAD, NZD, AUD, and JPY. Inflation rate records are created automatically for the added currencies and years. Existing data is preserved.

The included inflation rate data is calculated based on the difference between the average consumer price index of the record year and the previous year based on public data. For example, the 2016 inflation rate is used to convert 2015 currency amounts into the corresponding 2016 currency.

Add inflation rates before matching scope 3 procurement summary. If inflation rates are changed after procurement matching, recalculating the scope 3 procurement summary or carbon footprint recalculates the inflation rates used within the datasets.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 81fc2a3cba6696ea5e84642d343db7768f8eadd7cbfd580f9233df45b2de723d
title: Determination of Previous-Year Values from Weekly Measure Tables
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_reference_reading_data_from_weekly_measure_tables.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_reference_reading_data_from_weekly_measure_tables.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 36707194c924da60c1fa43b7469a6496b511467f6a62a76a71912de4bb0bf944
description: Understand how weekly data for custom calendars is read from the Weekly Measure tables.
products:
  - Consumer Goods
release: "264"
---
# Determination of Previous-Year Values from Weekly Measure Tables

Understand how weekly data for custom calendars is read from the Weekly Measure tables.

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

You can configure a Read KPI to read weekly data for custom calendars from the Weekly Measure Real or Weekly Measure Int tables with a year offset for a particular time scope. To calculate the data, the system:

- Determines the relevant period based on the time scope of the promotion.
- Determines the subperiods for the relevant period.
- Retrieves the value of each subperiod based on the weekday share profile.
- Maps the subperiod values from the previous year to the sub period values of the current year.
- Merges the subperiod values to determine the value of the relevant period.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_example.png)

Example Here’s some sample data:

- Year offset = 1
- Weekday share profile = 1/n
- Time Scope = In-store

![Sample data for reading data from weekly measure tables](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/consumer_goods_trade_promo/images/reading_data_from_weekly_measure_tables_example.png)

The promotion period is from Dec 22, 2021 – Jan 17, 2022 and the in-store period of the promotion period is from Dec 25, 2021 – Jan 10, 2022. The in-store period includes four sub periods and the value of each sub period for the current year is mapped from the corresponding sub period values of the previous year. Here’s how the value of each sub period is determined based on the weekday share profile:

- Sub period 1: Dec 25 = 70/7 = 10
- Sub period 2: Dec 26 – Jan 01 = (10+10) + (100 + 100 + 100 +100) = 420
- Sub period 3: Jan 02 – Jan 08 = (100 + 100 + 100) + (10+10+10+10+10) = 350
- Sub period 4: Jan 09 – Jan 10 = (10+10) = 20

The value of the in-store period is the sum of all the sub period values = 10 + 420 + 350 + 20 = 800.
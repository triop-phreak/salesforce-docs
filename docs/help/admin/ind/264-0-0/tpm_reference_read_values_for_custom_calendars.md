---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 72bd91e6490ab5063f2ca7df905b76ca90a60cfd7c603f2a112bb002e1f058b8
title: Understanding How KPIs are Calculated Based on Custom Calendars
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_reference_read_values_for_custom_calendars.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_reference_read_values_for_custom_calendars.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9cd408c9facab4ca04bde8e9307b0561084bf1023ad524dc86c83afcf0519116
description: Understand how the system reads and shows values for a custom calendar.
products:
  - Consumer Goods
release: "264"
---
# Understanding How KPIs are Calculated Based on Custom Calendars

Understand how the system reads and shows values for a custom calendar.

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

When a custom calendar is activated for a sales org, the P&L and account plan views reflect values for the periods in the custom calendar. To retrieve and show values for a custom calendar, the system:

- Uses custom periods to create weekly sub periods.
- Uses standard calendar months to create monthly sub periods.
- Uses object scope and time scope of a KPI and its conditions to determine timeframes.
- Considers customer category profile or weekday share profile to calculate the share for the days of the custom week. If the share of a period is zero, then the system equally distributes the values to all sub periods.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)

Note For custom periods, the system doesn’t consider the First Day of Week and First Week of Year. But, considers the first period with the start date in the new year as period 1 of the year.

- **[Example: Values in Custom Calendar](https://help.salesforce.com/s/articleView?id=ind.tpm_reference_example_1.htm&release=264.0.0&type=5)**  
    Here’s an example to explain how values are read for custom calendars.
- **[Example: Values for Custom Periods](https://help.salesforce.com/s/articleView?id=ind.tpm_reference_example_2.htm&release=264.0.0&type=5)**  
    Here’s an example to explain how values are read from weekly measure tables for custom periods with time scopes.
- **[Special Case: Promotion Border Correction](https://help.salesforce.com/s/articleView?id=ind.tpm_reference_special_case.htm&release=264.0.0&type=5)**  
    Understand this special case with promotion border correction activated.
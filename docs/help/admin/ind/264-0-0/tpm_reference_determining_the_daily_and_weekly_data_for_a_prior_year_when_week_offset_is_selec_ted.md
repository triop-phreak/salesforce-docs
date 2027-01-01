---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0e523aac354fb7bf43552918ecdc0bcc3d2a0728d6be9245d568ad693ccb0fba
title: Determination of Prior Year Values with Week Offset
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_reference_determining_the_daily_and_weekly_data_for_a_prior_year_when_week_offset_is_selec_ted.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_reference_determining_the_daily_and_weekly_data_for_a_prior_year_when_week_offset_is_selec_ted.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 443d225191b6d99fdf090dd9f9105a59677be2eca50ae17229fbfeb38be80d51
description: Understand how prior year values are determined when a week offset is applied to the Read KPI.
products:
  - Consumer Goods
release: "264"
---
# Determination of Prior Year Values with Week Offset

Understand how prior year values are determined when a week offset is applied to the Read KPI.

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

To determine the daily or weekly data for a promotion or account plan, the system checks the conditions for the past weeks and maps the condition values to the current period. If a Read KPI is configured to read daily data in the Data Source Monthly Table with a week offset, the system calculates the data by using the formula: (week - (week offset × 7 days)).

- Daily Data: If the week offset is set to 52 and the selected date range for the promotion is 30.12.2019 to 05.01.2020, the system fetches the data directly with a 52-week offset.
- Weekly Data: If the week offset is set to 52 and the selected date range for the promotion is 30.12.2019 to 26.01.2020, the system fetches the data directly with a 52-week offset. The resultant weekly values are calculated as the summation of individual daily data values.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)
    
    Note If the selected time range doesn’t start at the first day of the week, the system applies week day share profile to calculate the weekly values.
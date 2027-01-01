---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a30c82d9557f8dedaffeada1493738a34c205ac074ba8f83904025c31161c872
title: Determination of Prior Year Values for Standard Calendars
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_reference_determining_prior_year_values_for_standard_calendars.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_reference_determining_prior_year_values_for_standard_calendars.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6630fcd21620d9122c46d04d9d123da46f1f416675107cf36641200624177802
description: Determine prior year values for standard calendars.
products:
  - Consumer Goods
release: "264"
---
# Determination of Prior Year Values for Standard Calendars

Determine prior year values for standard calendars.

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

To determine the daily, weekly, or monthly data for time-dependent measures, the system checks the conditions for the past year and maps the condition values to the current year. If the promotion or account plan time range starts from the first day of the month, the system directly fetches the values from the corresponding values of the current year. But, if the promotion or account plan time range doesn’t start or end with the first or last day of month, the system applies week day share profile to calculate the monthly and weekly values. Additionally, when the time scope of a promotion begins or ends in the first or last period of the account plan, promotion border correction is applied to ensure accurate results. Time range for an account plan can’t be less than three months.

- **[Determination of Prior Year Values with Year Offset](https://help.salesforce.com/s/articleView?id=ind.tpm_reference_determining_prior_year_values_when_year_offset_is_selected.htm&release=264.0.0&type=5)**  
    Understand how prior year values are determined when a year offset is applied to the Read KPI.
- **[Determination of Prior Year Values with Week Offset](https://help.salesforce.com/s/articleView?id=ind.tpm_reference_determining_the_daily_and_weekly_data_for_a_prior_year_when_week_offset_is_selec_ted.htm&release=264.0.0&type=5)**  
    Understand how prior year values are determined when a week offset is applied to the Read KPI.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c09f6326785bfedceaaa62c8d735bc7cd43d37848dc8e64a82050aa532392b47
title: Company Settings Considerations for Salesforce Spiff
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_company_settings_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_company_settings_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 30b6851e71fa23b673dc8ec6d63455fa138b39dae0d0d319b1687981c52e5b59
description: Keep a few considerations in mind when working with company settings for Salesforce Spiff.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Company Settings Considerations for Salesforce Spiff

Keep a few considerations in mind when working with company settings for Salesforce Spiff.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:75%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d71887e74">Feature</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d71887e77">Consideration</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d71887e74 ">Data Syncing</td>

            <td data-label="Consideration" class="slds-cell-wrap" style="vertical-align:top;" headers="d71887e77 ">To sync data from any connectors every night at approximately 11:00 PM Mountain Time USA,
              leave this option turned on.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d71887e74 ">Fiscal Year Start Date</td>

            <td data-label="Consideration" class="slds-cell-wrap" style="vertical-align:top;" headers="d71887e77 ">
              <p>Changing the fiscal year start date can affect payout rules. The default value is January 1.
              </p>
              <p style="margin-bottom:0;">To reference fiscal year in your calculations, use the <code>beginning_of_fiscal_year()</code>, <code>end_of_fiscal_year()</code>, <code>beginning_of_fiscal_quarter()</code>, and <code>end_of_fiscal_quarter()</code> functions. See <a href="https://help.salesforce.com/s/articleView?id=sales.spiff_functions_date_period.htm&amp;release=264.0.0&amp;type=5" title="Functions for the beginning and end of a year, quarter, or month in Salesforce Spiff help you compare data during the specified time period. Combine these functions with other functions that process dates.">Year, Quarter, or Month Functions</a>. If the fiscal year start date changes, check whether any of your calculations require updates.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d71887e74 ">Time Zone</td>

            <td data-label="Consideration" class="slds-cell-wrap" style="vertical-align:top;" headers="d71887e77 ">Changing the time zone can affect time-sensitive data, such as deal close dates. </td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d71887e74 ">Corporate Currency</td>

            <td data-label="Consideration" class="slds-cell-wrap" style="vertical-align:top;" headers="d71887e77 ">
              <p>For total commissions, Spiff automatically converts statements calculated in a rep’s
                preferred currency to the corporate currency using the rate from that statement period.</p>
              <p style="margin-bottom:0;">If
                you upload your own currency conversion rates, those rates must be relative to this
                corporate currency. See <a href="https://help.salesforce.com/s/articleView?id=sales.spiff_import_currency.htm&amp;release=264.0.0&amp;type=5" title="If you don't sync currency rates from Salesforce in Salesforce Spiff, you can specify your own conversation rate from your corporate currency setting in Spiff to other currencies. Download, modify, and upload a template currency rate file.">Import Currency Rates in Salesforce Spiff</a>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d71887e74 ">Currency Display Method</td>

            <td data-label="Consideration" class="slds-cell-wrap" style="vertical-align:top;" headers="d71887e77 ">This option determines whether to use symbols or ISO codes for currency values. This option
              doesn’t affect how the currency appears in Designer.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d71887e74 ">Ticket Management</td>

            <td data-label="Consideration" class="slds-cell-wrap" style="vertical-align:top;" headers="d71887e77 ">Provide support for admins, managers, and reps who have questions about their statements. See <a href="https://help.salesforce.com/s/articleView?id=sales.spiff_ticket.htm&amp;release=264.0.0&amp;type=5" title="Resolve reps' statement and obligation issues with a built-in ticket management system in Salesforce Spiff. You can also integrate an external ticket management system.">Ticket Management for Statements in Salesforce Spiff</a>.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d71887e74 ">Upload Logo</td>

            <td data-label="Consideration" class="slds-cell-wrap" style="vertical-align:top;" headers="d71887e77 ">Replace the default Spiff logo with a custom logo.</td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Year, Quarter, or Month Functions](https://help.salesforce.com/s/articleView?id=sales.spiff_functions_date_period.htm&release=264.0.0&type=5 "Functions for the beginning and end of a year, quarter, or month in Salesforce Spiff help you compare data during the specified time period. Combine these functions with other functions that process dates.")
- [beginning\_of\_fiscal\_quarter](https://help.salesforce.com/s/articleView?id=sales.spiff_function_ref_beginning_of_fiscal_quarter.htm&release=264.0.0&type=5 "Returns the first day of the fiscal quarter for a specific date or time in Salesforce Spiff. The return format is YYYY-MM-DD. If you haven't specified fiscal year dates in Spiff, this function falls back to a standard calendar year.")
- [beginning\_of\_fiscal\_year](https://help.salesforce.com/s/articleView?id=sales.spiff_function_ref_beginning_of_fiscal_year.htm&release=264.0.0&type=5 "Returns the first day of the fiscal year for a specific date or time in Salesforce Spiff. The return format is YYYY-MM-DD. If you haven't specified fiscal year dates in Spiff, this function falls back to a standard calendar year.")
- [end\_of\_fiscal\_quarter](https://help.salesforce.com/s/articleView?id=sales.spiff_function_ref_end_of_fiscal_quarter.htm&release=264.0.0&type=5 "Returns the last day of the fiscal quarter for a specific date or time in Salesforce Spiff. The return format is YYYY-MM-DD. If you haven't specified fiscal year dates in Spiff, this function falls back to a standard calendar year.")
- [end\_of\_fiscal\_year](https://help.salesforce.com/s/articleView?id=sales.spiff_function_ref_end_of_fiscal_year.htm&release=264.0.0&type=5 "Returns the last day of the fiscal year for a specific date or time in Salesforce Spiff. The return format is YYYY-MM-DD. If you haven't specified fiscal year dates in Spiff, this function falls back to a standard calendar year.")
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3a5cc5b300a8006244e95243badbedbe150e65bb1168b1e184d9bfbec5092c13
title: About Advanced Currency Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/administration_about_advanced_currency_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.administration_about_advanced_currency_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e1b0cb2216daf4ed6899ab4ca122ed8ab3ca322852fb41f2cbb6dc3fcbb0dd6f
description: Advanced currency management allows you to manage dated exchange rates within opportunities using Salesforce. Dated exchange rates allow you to map a conversion rate to a specific date range.
products:
  - Sales Cloud
release: "264"
---
# About Advanced Currency Management

Advanced currency management allows you to manage dated exchange rates within opportunities using Salesforce. Dated exchange rates allow you to map a conversion rate to a specific date range.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d38730e77">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d38730e77 ">To enable advanced currency management:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d38730e77 ">Customize Application</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d38730e77 ">To view currencies:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d38730e77 ">View Setup and Configuration</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d38730e77 ">To change currencies:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d38730e77 ">Customize Application</td>

        </tr>
      </tbody>
    </table>

For example, the exchange rate on January 1 was 1 USD to 1.39 AUD, but on February 1, it changed to 1 USD to 1.42 AUD. Your opportunities that closed between January 1 and February 1 use the first exchange rate (1 = 1.39), while opportunities that closed after February 1 used the second exchange rate (1 = 1.42).

Dated exchange rates are defined using a start date and a conversion rate. Each rate is in effect until either the end of time or the day before the next start date for that currency. The time between one start date and the next start date is called the exchange rate date range. These ranges can be as small as a day and as large as all time.

To enable or disable advanced currency management, see [Enabling or Disabling Advanced Currency Management](https://help.salesforce.com/s/articleView?id=sales.administration_enable_advanced_currency_management.htm&release=264.0.0&type=5 "Turn on advanced currency management.").

When advanced currency management is first enabled, your existing exchange rates automatically become the first set of dated exchange rates. These rates are valid for all time, until you define another set of exchange rates.

If you disable advanced currency management, all currency conversions use the static conversion rate. See [Edit Conversion Rates](https://help.salesforce.com/articleView?id=editing_conversion_rates.htm&language=en_US).

## Advanced Currency Management Considerations

- Dated exchange rates are used for opportunities, opportunity products, opportunity product schedules, campaign opportunity fields, opportunity splits, and reports related to these objects and fields. Dated exchange rates are not used in forecasting, currency fields in other objects, or currency fields in other types of reports. Dated exchange rates are also not used when calculating formula fields with a formula return type of “Currency.”
- Salesforce orgs with advanced currency management support roll-up summary fields between two advanced currency management objects. For example, roll-up summary fields are supported from an opportunity line item object to its opportunity object, because both are advanced currency management enabled. However, if you enable advanced currency management, you can’t create roll-up summary fields that calculate currency on the opportunity object rolling up to the account object. You also can’t filter on the opportunity currency field on the account object. All existing currency-related roll-up summary fields on the opportunity object that summarize objects that don’t support dated exchange rates are disabled and their values are no longer calculated. If your org enables advanced currency management, delete any currency roll-up summary fields using opportunities and accounts or opportunities and custom objects.
- Campaign opportunity fields use dated exchange rates when calculating the amount in the campaign currency. However, they don’t use dated exchange rates when converting those amounts to the user currency.
- Cross-object formulas always use the static conversion rate for currency conversion.
- If advanced currency management is enabled, you can't bind Visualforce pages that use `<apex:inputField>` or `<apex:outputField>` components to currency fields that support advanced currency management.

- **[Enable or Disable Advanced Currency Management](https://help.salesforce.com/s/articleView?id=sales.administration_enable_advanced_currency_management.htm&release=264.0.0&type=5)**  
    Turn on advanced currency management.

#### See Also

- [Manage Multiple Currencies](https://help.salesforce.com/s/articleView?id=sales.admin_currency.htm&release=264.0.0&type=5 "Give your sales team the ability to use multiple currencies in opportunities, forecasts, quotes, reports, and other data.")
- [Activate and Deactivate Currencies](https://help.salesforce.com/s/articleView?id=sales.activating_and_deactivating_currencies.htm&release=264.0.0&type=5 "For orgs with multiple currencies, specify which currencies are supported by activating or deactivating currencies.")
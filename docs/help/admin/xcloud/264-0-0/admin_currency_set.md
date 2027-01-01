---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c9cea3e4389e1a6b0f3b83efb3bb5d8acb9b93306b03a6a1879d702a15759bb8
title: Set Your Personal or Organization-Wide Currency
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/admin_currency_set.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.admin_currency_set.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2848ce26d96a7437a08b5650a9d025135a17e746eaed1c2f460915d5975a9205
description: If you have a single-currency organization, you can set the default currency for your organization. Multi-currency organizations don’t have a default currency. Instead, change your corporate currency or your personal currency.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Set Your Personal or Organization-Wide Currency

If you have a single-currency organization, you can set the default currency for your organization. Multi-currency organizations don’t have a default currency. Instead, change your corporate currency or your personal currency.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Group</strong>, <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d59117e59">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d59117e59 ">To view currencies:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d59117e59 ">View Setup and Configuration</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d59117e59 ">To change currencies:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d59117e59 ">Customize Application</td>
          </tr>
        </tbody>
      </table>

- **[Set Your Currency Locale](https://help.salesforce.com/s/articleView?id=xcloud.admin_currency_set_locale.htm&release=264.0.0&type=5)**  
    If you have a single-currency organization, you can set your default currency.
- **[Set Your Corporate Currency](https://help.salesforce.com/s/articleView?id=xcloud.admin_currency_set_corporate.htm&release=264.0.0&type=5)**  
    In multi-currency organizations, set or change your corporate currency to the currency in which your corporate headquarters reports revenue. All conversion rates are based on the corporate currency.
- **[Set Your Personal Currency](https://help.salesforce.com/s/articleView?id=xcloud.admin_currency_set_personal.htm&release=264.0.0&type=5)**  
    In multi-currency organizations, you can set a personal currency that’s different from the organization’s corporate currency.

#### See Also

- [Language, Locale, and Currency Settings](https://help.salesforce.com/s/articleView?id=xcloud.admin_language_locale_currency.htm&release=264.0.0&type=5 "The Salesforce settings for language, locale, time zone, and currency can affect how objects, such as Accounts, Leads, or Opportunities, are displayed.")
- [Edit Conversion Rates](https://help.salesforce.com/s/articleView?id=xcloud.editing_conversion_rates.htm&release=264.0.0&type=5 "You can manage static exchange rates between your active and inactive currencies and the corporate currency by editing the conversion rates. These exchange rates apply to all currency fields used in your organization. In addition to these conversion rates, some organizations use dated exchange rates for opportunities and opportunity products.")
- [Supported Currencies (ICU)](https://help.salesforce.com/s/articleView?id=xcloud.admin_supported_currencies.htm&release=264.0.0&type=5 "Salesforce supported currencies, listed by locale with International Components for Unicode (ICU) formats.")
- [Supported Number, Name, and Address Formats (ICU)](https://help.salesforce.com/s/articleView?id=xcloud.admin_supported_locales.htm&release=264.0.0&type=5 "Salesforce supported locales with their International Components for Unicode (ICU) formats for numbers, name, and address.")
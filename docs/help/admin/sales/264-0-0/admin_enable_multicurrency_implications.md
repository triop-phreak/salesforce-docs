---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f8933ef217eb5830caf589c8c9687c3f897962d48628602fe8b28cfb4e18c40c
title: Considerations for Enabling Multiple Currencies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/admin_enable_multicurrency_implications.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.admin_enable_multicurrency_implications.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e63a2342fc331000ca9bade419261dd559e3a6f9ee7ae091af060ec4ffc3ce5d
description: Enabling multiple currencies introduces permanent changes in your org. Before proceeding, be aware of these implications to ensure a smooth transition.
products:
  - Sales Cloud
release: "264"
---
# Considerations for Enabling Multiple Currencies

Enabling multiple currencies introduces permanent changes in your org. Before proceeding, be aware of these implications to ensure a smooth transition.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Group</strong>, <strong>Starter</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Developer</strong>, and <strong>Database.com</strong> Editions</td></tr></tbody></table>

- After you turn on multiple currencies for your Salesforce org, you can't turn it off.
- If you turn on multiple currencies, [field-to-field filters](https://help.salesforce.com/articleView?id=reports_builder_filtering_field_to_field.htm&language=en_US) in reports don't support currency fields, like amount.
- Upon enablement, existing records are stamped with a default currency code that you provide in your enablement request. For example, if your org contains records that use USD and EUR, switch them all to the same default currency before enablement. Support for this type of conversion is also available as a Salesforce paid implementation service.
- Standard and custom objects, such as Account, Lead, Case, Opportunities, Opportunity Products, Opportunity Product Schedules, and Campaign Opportunities, have currency fields that support multiple currencies. Reports related to these objects and fields also support multiple currencies. By default, page layouts for these objects have multi-currency-compatible fields in which you can specify the currency for the record. Typically, these fields are available only when creating a record or editing an existing record. The selected currency is used for the primary amount field.
- When you create and test a package, the temporary build org has only USD configured. Using a currency code other than USD for testing results in an error
- After enablement, the number of decimal places defined in a custom currency field is ignored. Instead, set decimal places per currency through Manage Currencies in Setup.
- After enablement, the primary currency shows as usual and, optionally, a secondary currency amount appears in parentheses. The primary currency is typically the default corporate currency, unless it's overridden at the record level. The amount shown in parentheses is the user's personal default currency. Salesforce calculates the converted amount using a two-step sequence: the record currency converts to the corporate currency first, then converts again to the user's personal currency. Because conversion happens in two steps, outdated conversion rates can compound variation across both conversions. To minimize variation in converted amounts, keep your conversion rates current. To control whether the converted currency amount appears, turn on or off parenthetical currency conversion from the Manage Currencies page.
- In reports, the primary currency reflects either the default corporate currency or the currency selected for the record. The secondary currency reflects the personal default currency of the user running the report, or the currency specified in the report criteria.
- Users can specify a personal default currency on their personal information page. If parenthetical currency conversion is turned on, the personal default currency is shown as the secondary currency amount (converted amount). Changing the personal default currency updates the converted amount in real time.
- After a currency is added to an org's list of supported currencies, it can't be deleted from the admin's list of currencies, even when it's deactivated. The presence of inactive currencies in the administrator's list is a cosmetic issue that doesn't affect end users. A deactivated currency isn't visible to end users, but remains visible to administrators. Salesforce recommends that you keep this issue in mind during testing and use only those currencies that you eventually plan to use.
- After enablement, all currency fields show the ISO code of the currency before the amount. For example, $100 displays as USD 100.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/images/icon_note.png)
    
    Note If you have only one currency in your multi-currency org, you can set a preference to show currency symbols instead of ISO codes. To show currency symbols, search Setup for User Interface, and then select **Show currency symbols instead of ISO codes** in the Currency Display Settings section of the User Interface settings page. If you later enable more currencies in your organization, ISO codes display, and this preference is no longer available. This preference applies only in the standard Salesforce user interface.
    
    When you [activate multiple currencies](https://help.salesforce.com/s/articleView?id=sales.activating_and_deactivating_currencies.htm&release=264.0.0&type=5 "For orgs with multiple currencies, specify which currencies are supported by activating or deactivating currencies."), you specify the number of decimal places to show However, when Show currency symbols instead of ISO codes is enabled, the specified decimal places for multiple currencies are ignored.
- By default, all converted amounts rely on the current conversion rates defined for your org. Conversion rates must be set and updated manually. Changing the exchange rate automatically updates converted amounts on all records, including on closed opportunities.
    
    You can opt to use dated exchange rates by using [advanced currency management](https://help.salesforce.com/s/articleView?id=sales.administration_about_advanced_currency_management.htm&release=264.0.0&type=5 "Advanced currency management allows you to manage dated exchange rates within opportunities using Salesforce. Dated exchange rates allow you to map a conversion rate to a specific date range.") to track historical exchange rates. Advanced currency management allows you to maintain a list of exchange rates by date range. Converted currency amounts on opportunities show based on the specified Close Date, regardless of the opportunity stage. If the Close Date changes to a different exchange rate period, changing the Close Date impacts converted amounts.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/images/icon_note.png)
    
    Note Dated exchange rates aren't used in forecasting, currency fields in other objects, or currency fields in other types of reports.

#### See Also

- [Enable Multiple Currencies](https://help.salesforce.com/s/articleView?id=sales.admin_enable_multicurrency.htm&release=264.0.0&type=5 "To use multiple currencies, turn on the feature.")
- [Manage Multiple Currencies](https://help.salesforce.com/s/articleView?id=sales.admin_currency.htm&release=264.0.0&type=5 "Give your sales team the ability to use multiple currencies in opportunities, forecasts, quotes, reports, and other data.")
- [About Advanced Currency Management](https://help.salesforce.com/s/articleView?id=sales.administration_about_advanced_currency_management.htm&release=264.0.0&type=5 "Advanced currency management allows you to manage dated exchange rates within opportunities using Salesforce. Dated exchange rates allow you to map a conversion rate to a specific date range.")
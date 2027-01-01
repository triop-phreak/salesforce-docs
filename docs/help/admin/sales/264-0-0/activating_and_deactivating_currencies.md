---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 79e128a3524dd2ffe24a111334536a3b3f4e4a7c81cd670e574bd3f0237bccc2
title: Activate and Deactivate Currencies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/activating_and_deactivating_currencies.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.activating_and_deactivating_currencies.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 870467c8f5c0d95e5c8b8e79ad357c7190d4246c0d675aac4c854a368d3992bf
description: For orgs with multiple currencies, specify which currencies are supported by activating or deactivating currencies.
products:
  - Sales Cloud
release: "264"
---
# Activate and Deactivate Currencies

For orgs with multiple currencies, specify which currencies are supported by activating or deactivating currencies.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Starter</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d35089e75">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d35089e75 ">To view currencies:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d35089e75 ">View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d35089e75 ">To change currencies:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d35089e75 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

- Active currencies represent countries in which your org does business. Only active currencies can be entered in opportunities, forecasts, and other items. Once you activate a currency, you can never permanently delete it.
- Inactive currencies are currencies that your org no longer uses. You can have existing records that use inactive currencies, but you can’t enter new amounts that use inactive currencies.

To activate new currencies:

1. From Setup, enter Manage Currencies in the Quick Find box, then select **Manage Currencies**.
2. Click **New** in the Active Currencies related list.
3. Select a currency. Currencies are alphabetized using their ISO currency code.
4. Enter the conversion rate relative to your corporate currency.
5. Specify the number of decimal places to display for amounts in this currency.
6. Click **Save**.

To activate a currency from the list of inactive currencies, click **Activate** next to the currency.

To deactivate a currency, click **Deactivate** next to the currency. You can’t deactivate the corporate currency. Deactivating a currency does not alter amounts in items that use that currency. However, you can no longer enter new amounts using the inactive currency.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/images/icon_note.png)

Note Deactivating a currency that is set as a user’s personal currency automatically resets the user’s currency to the corporate currency.

#### See Also

- [Managing Multiple Currencies](https://help.salesforce.com/s/articleView?id=sales.admin_currency.htm&type=5&language=en_US)
- [Editing Conversion Rates](https://help.salesforce.com/s/articleView?id=xcloud.editing_conversion_rates.htm&type=5&language=en_US)
- [About Advanced Currency Management](https://help.salesforce.com/s/articleView?id=sales.administration_about_advanced_currency_management.htm&type=5&language=en_US)
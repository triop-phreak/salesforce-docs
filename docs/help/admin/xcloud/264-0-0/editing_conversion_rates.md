---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2fd00c3b90f503f8b0e4e1455e2dbd08f1c9f262d46c64de01a7a5b4a5c1ff6b
title: Edit Conversion Rates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/editing_conversion_rates.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.editing_conversion_rates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 731a34855a57a0f19bc79661f65cba0f2ccda61b31ad0cc18ed646db157f7d87
description: You can manage static exchange rates between your active and inactive currencies and the corporate currency by editing the conversion rates. These exchange rates apply to all currency fields used in your organization. In addition to these conversion rates, some organizations use dated exchange rates for opportunities and opportunity products.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Edit Conversion Rates

You can manage static exchange rates between your active and inactive currencies and the corporate currency by editing the conversion rates. These exchange rates apply to all currency fields used in your organization. In addition to these conversion rates, some organizations use dated exchange rates for opportunities and opportunity products.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d193085e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d193085e73 ">To view currencies:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d193085e73 ">View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d193085e73 ">To change currencies:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d193085e73 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. Search Setup for Manage Currencies.
2. If you use advanced currency management, click **Manage Currencies**.
3. In the Active Currencies or Inactive Currencies list, click **Edit Rates**.
4. Enter the conversion rate between each currency and your corporate currency.
5. Click **Save**.

When you change the conversion rates, currency amounts are updated using the new rates. Previous conversion rates are not stored. All conversions within opportunities, forecasts, and other amounts use the current conversion rate.

If your organization uses advanced currency management, you can also manage dated exchange rates for currency fields on opportunities and opportunity products.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note

- When Salesforce converts a currency amount, it uses a two-step sequence: the record currency converts to the corporate currency first, then converts again to the user's personal currency. Because conversion happens in two steps, outdated conversion rates can compound variation across both conversions. To minimize variation in converted amounts, keep your conversion rates current.
- You cannot track revenue gain or loss based on currency fluctuations.
- Changing conversion rates causes a mass recalculation of roll-up summary fields. This recalculation can take up to 30 minutes, depending on the number of records affected.
- You can also change a conversion rate via the API. However, if another roll-up summary recalculation for the same currency field is in progress, the age of that job affects the recalculation job that you triggered. Here’s what happens when you request a currency rate change via the API, and a related job is in progress.
    - If the other recalculation for the same currency field was kicked off less than 24 hours ago, your currency rate change isn’t saved. You can try again later or instead change the currency rate from Manage Currencies in Setup. Initiating the change from Setup stops the old job and triggers your recalculation to run.
    - If the other recalculation job was kicked off more than 24 hours ago, you can save your currency rate change and your job starts.

To check the status of your recalculation job, see the Background Jobs page in Setup.

#### See Also

- [Set Your Personal or Organization-Wide Currency](https://help.salesforce.com/s/articleView?id=xcloud.admin_currency_set.htm&release=264.0.0&type=5 "If you have a single-currency organization, you can set the default currency for your organization. Multi-currency organizations don’t have a default currency. Instead, change your corporate currency or your personal currency.")
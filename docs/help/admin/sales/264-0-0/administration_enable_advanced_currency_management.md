---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 304b3ea43ef5f33e26f7362a8652b87540ce97750e38e7388b727123bfedb22e
title: Enable or Disable Advanced Currency Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/administration_enable_advanced_currency_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.administration_enable_advanced_currency_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8442b512055a75adad00d83c51bdb8af906e3007b17112cb82c7f91be6ceed12
description: Turn on advanced currency management.
products:
  - Sales Cloud
release: "264"
---
# Enable or Disable Advanced Currency Management

Turn on advanced currency management.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d71296e79">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d71296e79 ">To enable advanced currency management:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d71296e79 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Enable multiple currencies for your org. For more information, see [Manage Multiple Currencies](https://help.salesforce.com/s/articleView?id=sales.admin_currency.htm&release=264.0.0&type=5 "Give your sales team the ability to use multiple currencies in opportunities, forecasts, quotes, reports, and other data.").

1. From Setup, enter Manage Currencies in the Quick Find box, then select **Manage Currencies**.
2. Click **Enable**.
3. When prompted, select Yes, I want to enable Advanced Currency Management and click **Enable**.
    
    When you first enable advanced currency management, your existing exchange rates automatically become the first set of dated exchange rates. These rates are valid for all time, until you define another set of exchange rates.

To disable advanced currency management, navigate to the Manage Currencies page, then click **Disable**. When prompted, select Yes, I want to disable Advanced Currency Management and click **Disable**.

If you disable advanced currency management, all currency conversions use the static conversion rate. See [Edit Conversion Rates](https://help.salesforce.com/articleView?id=editing_conversion_rates.htm&language=en_US).

When advanced currency management is enabled, Visualforce `<apex:inputField>` and `<apex:outputField>` components cannot display currency fields.

#### See Also

- [About Advanced Currency Management](https://help.salesforce.com/s/articleView?id=sales.administration_about_advanced_currency_management.htm&release=264.0.0&type=5 "Advanced currency management allows you to manage dated exchange rates within opportunities using Salesforce. Dated exchange rates allow you to map a conversion rate to a specific date range.")
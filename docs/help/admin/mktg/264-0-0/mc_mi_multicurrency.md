---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 53db1a9b34fdc3603244ff4b047fb31058061eef5935b9b3e997e7ac82b742ec
title: Enable Multicurrency Support for Marketing Intelligence
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_mi_multicurrency.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_mi_multicurrency.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d45324160dd248fe58bc9c7c8c18d7f138b14a64a98e8ceb99bfb7aab80b4fcd
description: Configure the currency settings in Salesforce so that dashboards display data accurately in Marketing Intelligence. If a dashboard uses a currency without a defined conversion rate, the system can't aggregate data, which causes errors. For orgs working with multiple currencies, first enable Multiple Currencies within your Company Information settings.
products:
  - Marketing
  - Marketing Cloud Intelligence
  - Marketing Cloud Next
release: "264"
---
# Enable Multicurrency Support for Marketing Intelligence

Configure the currency settings in Salesforce so that dashboards display data accurately in Marketing Intelligence. If a dashboard uses a currency without a defined conversion rate, the system can't aggregate data, which causes errors. For orgs working with multiple currencies, first enable Multiple Currencies within your Company Information settings.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d5949e64">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5949e64 ">To set and edit currencies and conversions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5949e64 ">Admin</td>

          </tr>
        </tbody>
      </table>

1. **Identify Missing Currencies**.
    
    Before configuring settings, test your semantic model to identify which currencies are present in your data. This process helps you cross-reference your source data against your existing currency settings to identify what needs to be added.
    
    1. From Setup, in the Quick Find box enter and select Semantic Layer.
    2. Select the semantic model associated with the dashboard displaying the error.
    3. Select **Test**.
    4. Under Dimensions, select these dimensions.
        
        - Engagement Data Source
        - Conversion Currency
        - Delivery Currency
        - Web Analytics Event Currency
        - Web Analytics Page Currency
        
        A currency isn't required for every dimension.
    5. Preview the data and identify all active currencies. For example USD, EUR, and GBP.
    6. Compare this list with your existing currency setup to identify missing currencies.
2. **Configure Currency Settings.**
    
    Use the currencies identified in the previous step to verify or update the configuration for your org. Begin with checking existing currency support.
    
    1. From Setup, in the Quick Find box enter and select Currency Connections.
    2. Review the currencies currently set for your org and determine your next steps.
        
        - Currency already listed: Update the conversion rate if needed. You're done.
        - Currency not listed: Continue to "Enable Multiple Currencies" to add it.
3. **Enable Multiple Currencies.**
    
    ![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mi-264-0-0-production-enus/28f3fece-62bc-417f-baf3-c55ed380fd5c/images/icon_warning.png)
    
    Warning Turning on multiple currencies introduces permanent changes to your org that can't be undone. Review the [Implications of Enabling Multiple Currencies](https://help.salesforce.com/s/articleView?id=sales.admin_enable_multicurrency_implications.htm&type=5&language=en_US) before proceeding.
    
    1. From Setup, in the Quick Find box enter and select Company Information.
    2. Under Organization Detail, check if **Activate Multiple Currencies** is selected.
    3. If not, click **Edit**, and under Currency Settings, select **Activate Multiple Currencies**.
4. **Enable Advanced Currency Management.**
    1. Click **Currency Setup** at the top of the page.
    2. Select **Enable Advanced Currency Management**.
    3. Select **Yes, I want to enable Advanced Currency Management**, and then click **Enable**.
5. **Add and Define Currencies**.
    1. In Currency Setup, click **New**.
    2. Select the currency type. Currencies are alphabetized using their ISO currency code.
    3. Enter the conversion rate relative to your corporate currency.
    4. Specify the number of decimal places to display for amounts in this currency.
    5. Save your work.
    6. Processing takes time. To verify completion, in setup in the Quick Find box, enter and select Currency Connections. Confirm the currency status is Active.
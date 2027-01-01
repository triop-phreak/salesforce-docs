---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2880d122ed78a90d57eaaed7f7a00bec94fce2d19adf7aa620dd0df85f6905ad
title: Multiple Currencies for Transactions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_set_up_multiple_currencies.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_set_up_multiple_currencies.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 55289fc480ce77c80386294e2208bcb4ac4ef7d0f0fe472e892452fa4ef61e6e
description: Turn on multiple currencies to help your users to transact in different global units. The system uses the currency code in the Quote or Order Currency fields to determine the transaction's currency.
products:
  - Revenue Cloud
release: "264"
---
# Multiple Currencies for Transactions

Turn on multiple currencies to help your users to transact in different global units. The system uses the currency code in the Quote or Order Currency fields to determine the transaction's currency.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud where Transaction Management is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d180897e69">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d180897e69 ">To edit pricing procedures: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d180897e69 ">Salesforce Pricing Design Time User</td>

          </tr>
        </tbody>
      </table>

1. Turn on and activate other currencies in Setup.
    - [Enable multiple currencies](https://help.salesforce.com/s/articleView?id=sales.admin_enable_multicurrency.htm&type=5&language=en_US)
    - [Activate and Deactivate Currencies](https://help.salesforce.com/s/articleView?id=sales.activating_and_deactivating_currencies.htm&type=5&language=en_US)
2. Create a price book for the new currencies and add your products. Create a price book for the currencies. See .
    
    See [Define Prices in Price Books](https://help.salesforce.com/s/articleView?id=ind.pricing_define_prices_in_price_books.htm&type=5&language=en_US)
3. Open your Pricing Procedure and deactivate the version.
4. Map the CurrencyIsoCode input variable to PricingCurrencyCode in the Pricing Setting element.
    
    [See Map Context Tags in Pricing Procedures.](https://help.salesforce.com/s/articleView?id=ind.pricing_map_context_tags_in_pricing_procedures.htm&type=5&language=en_US)
5. Activate the procedure.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note Only the [Place Sales Transaction API](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/connect_resources_place_sales_transaction.htm) supports multi-currency transactions.
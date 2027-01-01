---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3585bc9dc2f1f85f3a8a4ae0f7aa4080fcd8659804b83b6af833e54734e08bcc
title: Webstores for Order on Behalf Of (Optional, B2C OOBO Only)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_webstores_for_oobo_b2c.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_webstores_for_oobo_b2c.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6ca75bb6fd1f929a59f3e5ac5f22ca7123a538f9b9cdeba4454d21564d6856c6
description: To create orders that aren’t already being pulled in from a storefront through integration, create a webstore. If you’re using B2B Commerce or D2C Commerce, your webstores are already configured.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Webstores for Order on Behalf Of (Optional, B2C OOBO Only)

To create orders that aren’t already being pulled in from a storefront through integration, create a webstore. If you’re using B2B Commerce or D2C Commerce, your webstores are already configured.

### Required Editions

Previous step: [Configure a Delivery Method for Order on Behalf Of](https://help.salesforce.com/s/articleView?id=commerce.om_delivery_methods_oobo.htm&release=264.0.0&type=5 "To ensure that orders are consistently mapped from B2C Commerce, configure the delivery methods in your org that correspond to the shipping methods in your storefront.")

See all steps in [Order on Behalf Of Setup](https://help.salesforce.com/s/articleView?id=commerce.om_order_on_behalf_of_setup_oobo.htm&release=264.0.0&type=5 "After you’ve installed and configured either an Order Management or B2B Commerce org or B2C Commerce instance, there are some Order on Behalf Of (OOBO) specific steps to take. Many of these tasks are the same whether you’re using Order Entry or OOBO. However, there are a few steps that are specific to the individual products. Complete the steps for your product and organization.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.om_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

To create a webstore, you need the Order Management Operations Manager permission set. If your store supports multiple currencies, create a webstore record for each possible combination of currency and locale that can appear in your order data. You can’t create a webstore record with the required values in the Lightning UI, so use a tool that can execute anonymous apex code, such the Developer Console.

Define these properties.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Name</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Any unique name that lets the customer service representative know what store
              they’re shopping on.</p>
            <p style="margin-bottom:0;">For multicurrency orgs, we recommend that you include the
              currency and locale in the name.</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">CurrencyIsoCode</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">Required if your org supports multiple currencies. This value must match the
              currency code of the B2C Commerce storefront.</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">DefaultLanguage</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">Required if your org supports multiple languages. This value must match the locale
              ID of the B2C Commerce storefront. This property isn’t available if you aren’t assigned the
              Order On Behalf Of permission set.</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">DefaultTaxLocaleType</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>NET or GROSS</p>
            <p style="margin-bottom:0;">This value must match the tax type of the B2C Commerce
              storefront.</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">ExternalReference&nbsp;</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Use the format instanceId + @ + siteId. For example, abc_123@SiteGenesis</p>
            <p>Your storefront’s instance ID is the same as its tenant ID. To get your storefront’s tenant ID,
              log in to B2C Commerce Business Manager and go to <span class="menucascade"><strong class="uicontrol">Administration</strong> | <strong class="uicontrol">Operation</strong> | <strong class="uicontrol">Server Status</strong></span>. The tenant.id is listed on the Server Properties tab.</p>
            <p style="margin-bottom:0;">If your B2C
              Commerce instance is version 22.10 or earlier, Business Manager doesn’t include the
              Salesforce Order Management Integration Administration page. To get your tenant ID, contact
              Salesforce Support. </p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">LocationId</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">Optional. If you don’t specify an existing location, the system creates a location
              and sets this value to its ID. In that case, it sets the new location’s LocationType field
              to Virtual and its ExternalReference field to null. If you include custom validations for
              the Location object, they must account for these values.</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">OrderLifecycleType</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">UNMANAGED</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">SupportedCurrencies</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">Required if your org supports multiple currencies. Include only one value, which
              must match CurrencyIsoCode.</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">SupportedLanguages</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">Required if your org supports multiple languages. Include only one value, which must
              match DefaultLanguage.</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Type</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">B2C</p>
          </td>

        </tr>
      </tbody>
    </table>

Watch the video to see how you can configure WebStore records.

If you can’t watch the video in full screen, open the video on a new tab: [Configure WebStore records](https://play.vidyard.com/e9igYdoRnn1SL1LuSribbR?).

Next step: [Activate the Order on Behalf Of Flow Template](https://help.salesforce.com/s/articleView?id=commerce.om_activate_oobo_flow.htm&release=264.0.0&type=5 "The Order on Behalf Of flow lets a customer service representative use OOBO or Order Entry to create an order on behalf of a customer. To use the flow, copy and activate the flow template, and then customize the flow as needed.")

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/images/icon_example.png)

Example This Apex example creates a webstore record.

```

    WebStore createWebStore( String name, String instanceId, String siteId )
        { WebStore store = new WebStore( 
            Name = name, 
            // Either NET or GROSS 
            DefaultTaxLocaleType = 'NET', 
            // Format expected is instanceId@siteId; example abc_123@SiteGenesis // If multicurrency is enabled then uncomment these lines: 
            //CurrencyIsoCode = 'USD', 
            //DefaultLanguage = 'en_US', 
            //SupportedCurrencies = 'USD', 
            //SupportedLanguages 'en_US', 
            ExternalReference = instanceId + '@' + siteId, 
            Type = 'B2CE'); 
        return store; 
    }
    
    WebStore webStoreRecord = createWebStore('Apex1 WebStore', 'abc_123', 'SiteGenesis'); insert webStoreRecord;
```

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/images/icon_example.png)

Example This multicurrency example has one site that supports US orders in US dollars. Another site supports UK orders in pounds or euros and also supports orders from France in euros. Create four webstore records with these values. Salesforce Order Entry Implementation Configure Order on Behalf Of Flow.

       
| Name | External Reference | Currency IsoCode | Default Language | DefaultTax LocaleType | Supported Currencies | Supported Languages | Type |
| --- | --- | --- | --- | --- | --- | --- | --- |
| SiteGenesis USD | abc\_123@SiteGenesis | USD | en\_US | NET | USD | en\_US | B2C |
| SiteGenesis Global GBP en | abc\_123@ SiteGenesis | GlobalGBP | en\_GB | GROSS | GBP | en\_GB | B2C |
| SiteGenesis Global EUR fr | abc\_123@ SiteGenesis | GlobalEUR | fr\_FR | GROSS | EUR | fr\_FR | B2C |
| SiteGenesis Global EUR en | abc\_123@ SiteGenesis | GlobalEUR | en\_GB | GROSS | EUR | en\_GB | B2C |

#### See Also

- [Order on Behalf Of Setup](https://help.salesforce.com/s/articleView?id=commerce.om_order_on_behalf_of_setup_oobo.htm&release=264.0.0&type=5 "After you’ve installed and configured either an Order Management or B2B Commerce org or B2C Commerce instance, there are some Order on Behalf Of (OOBO) specific steps to take. Many of these tasks are the same whether you’re using Order Entry or OOBO. However, there are a few steps that are specific to the individual products. Complete the steps for your product and organization.")
- [Video: Order on Behalf Of Setup](https://www.youtube.com/playlist?list=PLFNbZmUNjID6fmv7KZypuUcS32g2Tseu2)
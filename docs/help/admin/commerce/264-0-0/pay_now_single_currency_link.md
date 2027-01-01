---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2e282643f1d3e884d2bf8991fd7b8a848e5d6c1084c55135400d3a1b49b489d9
title: Generate a Payment Link for a Single-Currency Org
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/pay_now_single_currency_link.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.pay_now_single_currency_link.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 560371fadf353eed95125a730050f58135d6d42c9ab790ed24b5f177c8764d08
description: The default Generate Payment Link flow for Pay Now is set up for multi-currency orgs. To generate payment links for a single-currency org, you have to edit the flow and remove all references to the Get Default Currency from Store flow element.
products:
  - Salesforce Payments
  - Commerce
release: "264"
---
# Generate a Payment Link for a Single-Currency Org

The default Generate Payment Link flow for Pay Now is set up for multi-currency orgs. To generate payment links for a single-currency org, you have to edit the flow and remove all references to the Get Default Currency from Store flow element.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.payments_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

1. Click ![Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-payments-264-0-0-production-enus/11db33f9-98be-47cb-bbd9-0abfa64688df/payments/images/payments_setup_icon_no_border.png) at the top of the page, then select Setup.
2. In the Quick Find box, find, and select **Company Information**.
3. In the Organizational Details section, confirm that the **Activate Multiple Currencies** checkbox isn’t selected. That unchecked setting indicates you have a single-currency org.
    
    You can’t switch this setting from multi-currency to single-currency.
4. Return to the Quick Find box, and find and select Flows.
5. Open the Generate Payment Link flow and take one of these actions:
    - If you added the payment link flow to an action in a Salesforce record, update the existing flow associated with the action.
    - Create a flow from the Generate Payment Link flow by saving it with a new name.
6. In the Predefined Amount path of the flow, edit the **Predefined Amount Payment Link** element and delete the entry for the CurrencyIsoCode field for the Payment Link object.
7. In the With Products path of the flow, complete these modifications:
    1. Edit the **Get Price Book Entries** element and delete the CurrencyIsoCode field for the Price Book Entry object.
    2. Edit the **Prepare Cart Input** element and delete the CartInput > currencyIsoCode variable.
    3. Edit the **Create Payment Link Record** element and delete the CurrencyIsoCode field for the Payment Link object.
8. After you remove all references to the **Get Default Currency from Store** element, delete it.

![Get Default Currency from Store element in the generate payment link flow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-payments-264-0-0-production-enus/11db33f9-98be-47cb-bbd9-0abfa64688df/payments/images/getcurrencyfromstore_flow_element.png)

If you edited a flow associated with an action, any subsequent links you generate are suitable for a single-currency org. If you created a new flow, add the flow to an action in a Salesforce record.

#### See Also

- [Add a Payment Link to a Salesforce Record](https://help.salesforce.com/s/articleView?id=commerce.pay_now_app_integration.htm&language=en_US)
- [Flow Builder](https://help.salesforce.com/s/articleView?id=platform.flow.htm&type=5&language=en_US)
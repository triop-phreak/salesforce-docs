---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aa741934545c6f2986c359171446fb1be2aab93b4520de9c9fb72cd5e1738bac
title: Pay Now Payment Links
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/pay_now_payment_link_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.pay_now_payment_link_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2a365b8793e24d873b0659f675ad9880d6854acc917000ef31f42ef4cfa40a69
description: With Pay Now, you can create unique or reusable payment links that you share with your customers to accept payment. The link takes the customer to a branded, mobile-responsive web page where they can enter their payment details. Add a payment link to any Salesforce record for integration into existing workflows.
products:
  - Salesforce Payments
  - Commerce
release: "264"
---
# Pay Now Payment Links

With Pay Now, you can create unique or reusable payment links that you share with your customers to accept payment. The link takes the customer to a branded, mobile-responsive web page where they can enter their payment details. Add a payment link to any Salesforce record for integration into existing workflows.

- **[Payment Link Types](https://help.salesforce.com/s/articleView?id=commerce.pay_now_link_types.htm&release=264.0.0&type=5)**  
    Use the Generate Payment Link flow in Flow Builder to create links for products with predefined amounts or with preselected products. If your org has Salesforce Payments only, then the Predefined Amount Link is the only link type available. If your org has Salesforce Payments and Commerce, then the Predefined Amount Link and With Products Link types are both available. You can also create a custom flow.
- **[Generate a Pay Now Payment Link](https://help.salesforce.com/s/articleView?id=commerce.pay_now_generate_link.htm&release=264.0.0&type=5)**  
    To create payment links, use the Generate Payment Link flow in Flow Builder. This flow automates payment link generation. You can also customize the flow to pass custom metadata with a payment link. The third-party payment gateway uses this custom data to reconcile transactions and track invoices.
- **[Add a Payment Link to a Salesforce Record](https://help.salesforce.com/s/articleView?id=commerce.pay_now_app_integration.htm&release=264.0.0&type=5)**  
    To create a Pay Now payment link, use the Generate Payment Link flow. This flow guides you through the link creation process. How you incorporate a link into your business application and share it with your customer is specific to your work flow.
- **[Generate a Payment Link for a Single-Currency Org](https://help.salesforce.com/s/articleView?id=commerce.pay_now_single_currency_link.htm&release=264.0.0&type=5)**  
    The default Generate Payment Link flow for Pay Now is set up for multi-currency orgs. To generate payment links for a single-currency org, you have to edit the flow and remove all references to the Get Default Currency from Store flow element.
- **[Custom Metadata for Pay Now Payment Links](https://help.salesforce.com/s/articleView?id=commerce.pay_now_custom_metadata_paymentlink.htm&release=264.0.0&type=5)**  
    Add invoice number, order ID, or internal reference as custom metadata when generating a Pay Now payment link for B2B Commerce. This metadata is sent to payment gateways so merchants can use this data to reconcile transactions against their own invoices or internal IDs.
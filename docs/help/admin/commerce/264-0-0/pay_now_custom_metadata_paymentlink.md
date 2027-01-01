---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: af69226c016e67568dc2e9c36ff8e37ac637ef9c89abc4cbf2e7cf138eab6b00
title: Custom Metadata for Pay Now Payment Links
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/pay_now_custom_metadata_paymentlink.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.pay_now_custom_metadata_paymentlink.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f8ff15eac8700d7edf28f7192af730ae11cbaf12b53e278394ffbe799474a208
description: Add invoice number, order ID, or internal reference as custom metadata when generating a Pay Now payment link for B2B Commerce. This metadata is sent to payment gateways so merchants can use this data to reconcile transactions against their own invoices or internal IDs.
products:
  - Salesforce Payments
  - Commerce
release: "264"
---
# Custom Metadata for Pay Now Payment Links

Add invoice number, order ID, or internal reference as custom metadata when generating a Pay Now payment link for B2B Commerce. This metadata is sent to payment gateways so merchants can use this data to reconcile transactions against their own invoices or internal IDs.

When you create a payment link, enter your reference data in the Custom Metadata field on the Payment Link object. To include your custom metadata, in Flow Builder, customize the Generate Payment Link flow.

The Custom Metadata field holds up to 1,000 characters and supports two formats. Plain text sends the entire string as a single metadata entry. Use this format when one reference value is enough. Key-value pairs send each pair as a separate metadata entry. Write one pair per line in the key=value format. For example, this entry shows a metadata entry for invoice ID, customer reference number, and tax ID.

```
invoiceId=INV-10293
customerRef=ACME-2026-Q3
Tax Id = 687-GHJHGHJ IN
```

To distinguish custom metadata from gateway-specific metadata, each value in Stripe and Adyen is prefixed with `sfp_c.` before sending the data to Stripe or Adyen. In the example, Stripe and Adyen send the keys as `sfp_c.invoiceId`, `sfp_c.customerRef`, and `sfp_c.TaxId`. In other words, `invoiceId=INV-10293` is sent as `sfp_c.invoiceId=INV-10293`.

 
| Metadata Field Limit | Value |
| --- | --- |
| Key-value pairs | Up to 5 |
| Key length | 20 characters |
| Value length | 80 characters |
| Allowed characters | Letters, numbers, spaces, \_ - / . : # $ = |

For incorrect metadata or metadata with errors, the affected pairs are skipped and the payment link is created without that data. After you set up custom metadata, it's recommended that you make a test payment and verify the metadata in your gateway dashboard.

## Limitations

- The Custom Metadata field doesn't appear in Object Manager, so you can't add it to page layouts. You can read and set the field through the API, Apex, and flow.
- Salesforce doesn't copy custom metadata to Payment or Payment Intent records. To reconcile transactions, use your gateway's dashboard or reports.

## Example: Create a B2B Commerce Payment Link with Custom Metadata

This example shows custom metadata in a JSON request body in the PaymentLink REST API.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-payments-264-0-0-production-enus/11db33f9-98be-47cb-bbd9-0abfa64688df/images/icon_example.png)

Example

Separate key-value pairs with `\n`. Include any other fields that your payment links require.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-payments-264-0-0-production-enus/11db33f9-98be-47cb-bbd9-0abfa64688df/images/icon_example.png)

Example

```
POST /services/data/v68.0/sobjects/PaymentLink
{
  "Amount": 150.00,
  "CurrencyIsoCode": "USD",
  "Title": "Invoice INV-10293",
  "CustomMetadata": "invoiceId=INV-10293\ncustomerRef=ACME-2026-Q3"
}
```

## Example: Add Custom Metadata from a Record in the Generate Payment Link Flow

The Generate Payment link flow creates payment links from a record page. To pass custom metadata when generating a link from the flow, save a copy of the template in Flow Builder. Then add a text input variable for the metadata value. This example uses the Opportunity object.

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Open the Generate Payment Link flow, and save it as a new flow.
3. Create a variable resource with these settings.
    - API Name: `recordId`
    - Data Type: Text
    - Available for input: Selected
4. At the start of the flow, add a Get Records element that gets the Opportunity record where ID equals `{!recordId}`. Store only the first record.
5. Create a Text Template resource named CustomMetadataTemplate, and select View as Plain Text. Enter one key-value pair per line, by using merge fields from the record.
    
    ```
    oppId={!Get_Opportunity.Id} 
    poNumber={!Get_Opportunity.PO_Number__c} 
    ```
6. Open the Predefined Amount Payment Link element. Under Set Field Values, add the Custom metadata field and set its value to `{!CustomMetadataTemplate}`.
7. Save and activate the flow.
8. Create a quick action of type Flow on the Opportunity object that runs your flow. Then add the action to the Opportunity page layout or Lightning record page. When a user runs the action from a record, Salesforce passes the record ID to the `recordId` variable.

#### See Also

- [Generate a Pay Now Payment Link](https://help.salesforce.com/s/articleView?id=commerce.pay_now_generate_link.htm&release=264.0.0&type=5 "To create payment links, use the Generate Payment Link flow in Flow Builder. This flow automates payment link generation. You can also customize the flow to pass custom metadata with a payment link. The third-party payment gateway uses this custom data to reconcile transactions and track invoices.")
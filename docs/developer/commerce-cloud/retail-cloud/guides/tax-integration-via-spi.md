---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6fc5d7da137a782f5d643794e31b992ce842bb3e970089816382c2d045ac0525
title: Set Up Tax Integration Using SPI
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/retail-cloud/guides/tax-integration-via-spi.md
canonical_url: https://developer.salesforce.com/docs/commerce/retail-cloud/guide/tax-integration-via-spi.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 44c5e1f863acbda66e7b2fd37ef9bcd861f3ecd5bc9aeb90374cfa09a32a7de8
products:
  - Retail
---
# Set Up Tax Integration Using SPI

Point of Sale (POS) SPIs empower merchants to calculate taxes according to their own system's rules. Retrieve tax rates for offline transactions and access a list of supported tax exemptions. Also finalize the taxes applied to sales transactions.

## Prerequisites

- Modern POS App Build: 10.0.1 or greater
- Platform Support: iPad & iPhone
- Offline Support: No

**note:** For details on this SPI, see [Tax Calculation SPI](https://developer.salesforce.com/docs/commerce/retail-cloud/references/tax-calculation-spi?meta=Summary) in the Point of Sale reference documentation.

For a comprehensive list of POS APIs and SPIs, see [Point of Sale API, SPI, and Webhook Overview](https://developer.salesforce.com/docs/commerce/retail-cloud/guide/retail-cloud-api-spi-webhook-specs.html).

## Tax SPIs

1. Calculate Tax - Calculates the tax based on the rules defined in the merchant's system. The request includes a list of products, applicable tax exemptions, and the originating and destination addresses to apply the correct tax rates.

`POST/merchant/spi/sample/endpoint/taxEngine/calculateTax`

1. Download Tax Rates - Retrieves a list of tax or VAT rates for offline transactions. The request can include optional parameters like country code, state, city, and postal code. The response is provided in CSV format. The first line contains the column headers and subsequent lines include the corresponding tax or VAT rate values. For attributes and a sample file, refer to the "Tax Feed Specification section in [Tax Rates Feed & Setup](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_data_feeds_specs_tax_rates.htm&type=5) in _Salesforce Help_.

`GET/merchant/spi/sample/endpoint/taxEngine/downloadTaxRates`

3. Finalize Tax Submission - This optional SPI finalizes the taxes applied to sale transactions. It sends a list of products, the applied taxes, and the associated order ID to the tax engine.

`POST/merchant/spi/sample/endpoint/taxEngine/finalizeTaxSubmission`

4. Retrieve Tax Exemptions - Retrieves a list of tax exemptions supported by the merchant. The request can include optional parameters such as country code, state, city, and postal code.

`GET/merchant/spi/sample/endpoint/taxEngine/getTaxExemptions`

5. Verify Tax Engine - Verifies that the SPI Tax Engine is available and that requests can be sent. If this API is implemented, it's checked when verifying the feed source for offline taxes. If it is not implemented, it will be allowed to pass through and attempt to download tax rates.

`GET/merchant/spi/sample/endpoint/taxEngine/verify`

## Configure SPI

Create a custom connector SPI named `TAX_SERVICE` with the endpoint and other relevant details. This automatically generates the Tax Engine as an SPI. This configuration can be edited to set the shipping tax configuration. No additional details are required here; all other specifics should be included in the SPI.

1.  In CMS, go to **Integrations** | **Custom Connectors**.

2.  Click **Create**.![A screenshot shows the Custom Connection Configuration (SPI and Webhooks) dialog.](https://developer.salesforce.com/docs/media/retail-cloud/rt-adv-config-3p-int-tax-spi-setup.png)

3.  For Connector Type, select **SPI**.

4.  For Endpoint Name, select **TAX_SERVICE**.

5.  For API Endpoint, enter the common endpoint\URL base in the configuration. Create only one custom connector for tax. POS automatically appends each of the following paths to your base URL. Implement all of these methods with the exact ending keywords as specified:

    1.  `/calculateTax`

    2.  `/downloadTaxRates` (for offline transactions)

    3.  `/getTaxExemptions`

    4.  `/finalizeTaxSubmission` (if the store setting flag finalizeTaxOnOrderSubmission is enabled under **Store Management** | **Store Settings** | **Tax**)

    **important:** All four methods are mandatory, even if you don't use every feature. For example, implement `/getTaxExemptions` even if you don't offer tax exemptions. In that case, return a response with an empty `taxExemptions` array:

    ```json
    {
      "taxExemptions": []
    }
    ```

## Example Payloads

These are examples of the request payload and the response for the Calculate Tax SPI.

**Request**

```java
{
  "taxBuckets": [
    {
      "products": [
        {
          "amount": 0,
          "productId": "string",
          "quantity": 0,
          "orderItemId": "string",
          "description": "string",
          "taxClass": "string"
        }
      ],
      "taxExemptions": [
        {
          "customerName": "string",
          "cardNumber": "string",
          "taxExemptCode": "string",
          "taxExemptName": "string",
          "taxType": "CLASS"
        }
      ],
      "originStoreId": "string",
      "fromAddress": {
        "firstName": "string",
        "lastName": "string",
        "addressLine1": "string",
        "addressLine2": "string",
        "city": "string",
        "state": "string",
        "postalCode": "string",
        "countryCode": "string",
        "phone": "string",
        "storeId": "string",
        "emailAddress": "string"
      },
      "toAddress": {
        "firstName": "string",
        "lastName": "string",
        "addressLine1": "string",
        "addressLine2": "string",
        "city": "string",
        "state": "string",
        "postalCode": "string",
        "countryCode": "string",
        "phone": "string",
        "storeId": "string",
        "emailAddress": "string"
      }
    }
  ]
}
```

**Response**

```java
{
  "errorMessage": "Invalid request. Please check the request and try again.",
  "errorCode": "INTERNAL_ERROR",
  "taxItems": [
    {
      "amount": 0,
      "productId": "string",
      "quantity": 0,
      "orderItemId": "string",
      "description": "string",
      "taxClass": "string",
      "taxRecord": {
        "totalTax": 0,
        "taxRates": [
          {
            "taxRate": 0,
            "taxAmount": 0,
            "taxType": "CLASS",
            "taxCode": "string",
            "taxClass": "string",
            "perUnitTaxAmount": 0,
            "highPrecisionTaxAmount": 0,
            "taxName": "string",
            "isExempt": false,
            "taxExemptCode": "string",
            "taxExemptionAmount": 0,
            "countryCode": "string",
            "state": "string",
            "postalCode": "string"
          }
        ],
        "totalExemptionAmount": 0
      },
      "vatRecord": {
        "totalVat": 0,
        "vatRates": [
          {
            "taxRate": 0,
            "taxAmount": 0,
            "taxType": "CLASS",
            "taxCode": "string",
            "taxClass": "string",
            "perUnitTaxAmount": 0,
            "highPrecisionTaxAmount": 0,
            "taxName": "string",
            "isExempt": false,
            "taxExemptCode": "string",
            "taxExemptionAmount": 0,
            "countryCode": "string",
            "state": "string",
            "postalCode": "string"
          }
        ],
        "totalExemptionAmount": 0
      }
    }
  ],
  "error": true
}
```

**note:** For each product in the response, populate either `taxRecord` or `vatRecord`, not both. Merchants operating under a VAT model must send only `vatRecord`. If both `taxRecord` and `vatRecord` are present, the POS backend prioritizes `taxRecord` and generates standard tax rates instead of VAT rates, resulting in zero VAT records. The preceding example includes both records only to show the full response structure.

## Frequently Asked Questions (FAQs)

**For GET tax exemption, is this expected to be called once for any new tax exempt value (For example, Government, Military, etc.)?**

Yes, the call is made this each time a tax exemption is applied through the app.

**For POST tax, is this call made every time an item is added to the cart?**

Yes, the call is made each time a product is added to the cart.

**For GET download rates, do merchants run this every 24 hours like we do with Avalara?**

Yes, similar to Avalara, a job is set up to call the API and download the tax rates every 24 hours.

**For POST tax submission, when is this triggered? On order submission for every order?**

Yes, this is triggered during order submission for each order. This is optional for the merchant to implement.

**What do the following attributes mean?**

- `Total tax amount with high precision`: High precision means storing detailed tax amounts in our database and Tlog for reconciliation purposes. Generally, values are rounded to two decimal places (for example, 5.37 from 5.368125).
- `OrderItemId`: This is the sequence number of an item within the cart. For example, if it’s the third item out of 5 total items, Point of Sale passes 3, and we expect the same value back. If it does not match, it won't fail, but we expect the `orderItemId` to be returned along with the appropriate tax rate.

**Is there a tax bucket for each delivery group and its "to" shipping address?**

No, a separate tax calculation request is sent for each delivery group and shipping method/address. Each request is processed individually, meaning there aren't multiple tax buckets combined in a single request. The tax calculation SPI is called for each delivery group separately.

**Will each tax bucket contain only one item in the products array with `productId = "shipping"`?**

Yes.

**How does Point of Sale know which items in the delivery group the shipping tax is applied to when sending the response? Does the request contain a comma-separated list of all orderItemIds in the delivery group?**

The tax calculation request for shipping isn't tied to specific `orderItemIds`. Instead, the shipping price and shipping tax class apply to all items in that delivery group. The request is based solely on the shipping cost and tax class, without referencing individual order items.

**How does the app handle tax exemptions?**

When a tax exemption is applied through the app, a tax calculation request is sent to the SPI with the exemption details. The SPI responds with updated tax information, including:

- `taxExempt=true`: Indicates that the exemption has been applied.
- `taxExemptionAmount`: Specifies the exemption amount applied.

These fields are used to recalculate and display the adjusted tax amount in the app.

**note:** The `totalExemptionAmount` and `itemTax.taxExemptionAmount` in the SPI response are expected to be negative (-ve) values to properly reflect the tax reduction.

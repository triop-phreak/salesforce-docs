---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2f6c28475e6a6f4a2144fb1141694ce8454dc4f18fdf876802df4bf4254e60d1
title: collectPayment()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/paymentsservice/reference-lightning-paymentsservice-collectpayment.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-paymentsservice-collectpayment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ece27533dae2e7b583f21972fbe670d96a61ea21bc1906215c2cad511dd291b2
products:
  - Salesforce Platform
---
# collectPayment()

Collect a payment using the selected payment method.

## Syntax

```js
import { getPaymentsService } from 'lightning/mobileCapabilities';
collectPayment(options: CollectPaymentOptions): Promise<[CollectPaymentResult]>
```

## Parameters

- `CollectPaymentOptions`-An object described by these attributes.
  - `amount`-(Required) A text field that shows the amount intended to be collected in a decimal format (for example, 150.00).
  - `paymentMethod`-(Required) A text field that shows the requested payment method (for example, TAP_TO_PAY).
  - `currencyIsoCode`-(Required) A text field that represents the currency ISO code.
  - `merchantAccountId`-(Required) A text field that represents the ID of the Merchant Account object.
  - `merchantName`-(Required) A text field that shows the text that’s presented as the product/service name being paid for (for example, “Power Connector”).
  - `payerAccountId`-(Required) A text field that represents the ID of the Account object requesting to collect the payment.
  - `sourceObjectIds`-(Optional) A text field that represents the ID of the originating object for the payment (for example, ServiceAppointment ID, WorkOrder ID).
  - `permissionRationaleText`-(Optional) A text field that’s presented to the user if permission is missing (for example, location permission) and must be requested from the user. Defaults to a predefined text if it’s empty.

## Returns

A Promise object that resolves as a CollectPaymentResult object. If there’s an error, a rejected promise returns the error type of `PaymentsServiceFailure`.

## Usage

```js
myPaymentsService.collectPayments(options).then((results) => {
  const collectPaymentResult = JSON
  .parse(JSON.stringify(collectPaymentResult, undefined, 2));
  var msg = "Confirmation Status: " + confirmationStatus + ",
  Confirmation ID: " + confirmationId; console.log(msg);
  }
  )
  .catch((error) => {
    const msg = `Failed to collect payment: ${JSON.stringify(error)}`;
    console.log(msg);
    }
    );
```

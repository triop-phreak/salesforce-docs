---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 771ea9c5406f1366ccb2f226676c42d868bb39c8de7fa1d903e989a7471917cd
title: getSupportedPaymentMethods()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/paymentsservice/reference-lightning-paymentsservice-get.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-paymentsservice-get.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 20d57d75e6c25fe0d76a44f23676e60f078b9e54d49340e1a5f5a1ca4f82b9fa
products:
  - Salesforce Platform
---
# getSupportedPaymentMethods()

Get a list of supported payment methods for the specified device and verify whether the device supports Tap-To-Pay.

## Syntax

```js
import { getPaymentsService } from 'lightning/mobileCapabilities';
getSupportedPaymentMethods(options:
GetSupportedPaymentsMethodsOptions): Promise<[String]>
```

## Parameters

- `countryIsoCode`–(Required) A text field that represents the currency ISO code.
- `merchantAccountId`—(Required) A text field that represents the ID of the Merchant Account object.
- `permissionRationaleText`–(Optional) A text field that’s presented to the user in case permission is missing (for example, location permission) and must be requested from the user. Defaults to a predefined text if it’s empty.

## Returns

A Promise object that resolves to an array of string values. The values are available payment methods supported for the specific running device (for example, `["TAP_TO_PAY"]`). If there’s an error, a rejected promise returns the error type of `PaymentsServiceFailure`.

## Usage

```js
myPaymentsService
  .getSupprtedPaymentMethods(options)
  .then((results) => {
    const supportedPayments = JSON.parse(JSON.stringify(results, undefined, 2));
    const msg = `Available Payment Methods: ${supportedPayments}`;
    console.log(msg);
  })
  .catch((error) => {
    const msg = `Failed to get supprted payment methods: ${JSON.stringify(
      error
    )}`;
    console.log(msg);
  });
```

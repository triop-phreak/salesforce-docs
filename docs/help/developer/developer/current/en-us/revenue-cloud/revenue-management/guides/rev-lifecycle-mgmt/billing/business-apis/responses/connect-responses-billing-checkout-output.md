---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f02ab52899f5c4bd0392b0ae3d0f5e16aefeddc43ace36b74e851d5397416eda
title: Billing Checkout
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/responses/connect-responses-billing-checkout-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-billing-checkout-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bbd63b4a7697fc70c9f0cae917c1b6b5b539a12f7721bb9b92b4d838fee075ff
products:
  - Revenue Cloud
---

# Billing Checkout

Output representation of the billing checkout transaction result.

## JSON Example


```nolang
{
  "checkoutStatus": "InProgressPayment",
  "paymentId": "0azXXXXXXXXXXXXXXX",
  "paymentMethodId": "0dpXXXXXXXXXXXXXXX",
  "asyncOperationTrackerId": "9btXXXXXXXXXXXXXXX",
  "statusURL": "/services/data/v64.0/sobjects/RevenueAsyncOperation/9btXXXXXXXXXXXXXXX",
  "invoicePreview": null,
  "errorsList": []
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`async​Operation​Tracker​Id`|String|ID of the AsyncOperationTracker record that tracks the async message queue processing of this checkout.|Small, 68.0|68.0|
|`checkout​Status`|String|End-to-end status of the checkout process.|Small, 68.0|68.0|
|`errors​List`|[Billing Checkout Error](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-billing-checkout-error.md)[]|Details of the errors generated during the checkout transaction.|Big, 68.0|68.0|
|`invoice​Preview`|[Invoice Preview Result](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-invoice-preview-output.md)|Invoice Preview API response for the checkout cart. Populated only when `previewInvoice` is `true`.|Big, 68.0|68.0|
|`payment​Id`|String|ID of the successful payment record.|Big, 68.0|68.0|
|`payment​Method​Id`|String|ID of the newly saved payment method, if a new payment method was saved.|Big, 68.0|68.0|
|`status​URL`|String|URL to poll for the status of the async checkout processing (the RevenueAsyncOperation record).|Small, 68.0|68.0|

-   **[Billing Checkout Error](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-billing-checkout-error.md)**  


    Output representation of an error that occurred during a checkout transaction.



---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0bd72b32b5ef722a40e7fa9e816765ccbf0331db1b794c4cb5af0476a4d35872
title: Payments Service API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/paymentsservice/reference-lightning-paymentsservice.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-paymentsservice.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 79454d1c014c89ed7f431858b79a6accb64f271a28da86a5134505e3d0237e38
products:
  - Salesforce Platform
---
# Payments Service API

Collect payments from customers using Tap to Pay.

The **Syntax** sections in the next topics use TypeScript formatting. We use this formatting to make the API syntax easier to understand. For example, functions can be described by the function name, parameter name and type, and a return type like this one.

```js
CollectPayment(collectPaymentOptions: options): Promise<CollectPaymentResponse>
```

Optional parameters are appended with `?` like `objectInfo?: ObjectInfo`. For more information, see the [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/functions.html).

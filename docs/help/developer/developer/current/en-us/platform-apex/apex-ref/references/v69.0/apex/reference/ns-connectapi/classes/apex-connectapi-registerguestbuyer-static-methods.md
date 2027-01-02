---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8977f6b2f89f6a54a9dee625e771aaa9efb3a54905a572fbbdcfc0ee4457d418
title: RegisterGuestBuyer Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/classes/apex-connectapi-registerguestbuyer-static-methods.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-registerguestbuyer-static-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5704528bc57097af92f5d78c10852429a987057257b3ffe632d7b80f8bb8231f
products:
  - Salesforce Platform
---

# RegisterGuestBuyer Class

Register a guest buyer for a webstore using an account ID, enabling a guest buyer to order on behalf of another buyer.

## Namespace

[ConnectApi](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-classes-connect-api.md)

## RegisterGuestBuyer Methods

These methods are for `RegisterGuestBuyer`. All methods are static. Your org must have the Order Management Growth license or Order Management as part of Connected Commerce.

-   **[registerGuestBuyer(webstoreId, accountId)](#registerguestbuyerwebstoreid-accountid)**  


    Register a guest buyer for a webstore using an account ID. This method enables a guest buyer to order on behalf of another buyer.


### `registerGuestBuyer(webstoreId, accountId)`

Register a guest buyer for a webstore using an account ID. This method enables a guest buyer to order on behalf of another buyer.

#### API Version

60.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.RegisterGuestBuyerOutputRepresentation registerGuestBuyer(String webstoreId, String accountId)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _accountId_

    - : Type: String

      ID of the account for which the request is made.

#### Return Value

Type: [`ConnectApi.RegisterGuestBuyerOutputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-register-guest-buyer-output.md)


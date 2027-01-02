---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0862efbd5eea2ebda3db2d1bfdad82f75c7b4e8de00f893dbc0233aa97378685
title: registerGuestBuyer(guestBuyerInput)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/commerce-register-guest-buyer/reference-lightning-commerce-register-guest-buyer.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-commerce-register-guest-buyer.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 77e9c061061f2f22a1b35c74810841f818a1083a38d2ded32848baadec2f1dfb
products:
  - Salesforce Platform
---
# `registerGuestBuyer(guestBuyerInput)`

Registers a guest buyer account against a webstore.

## Syntax

```javascript
import { registerGuestBuyer } from 'lightning/commerceRegisterGuestBuyerApi';
registerGuestBuyer(guestBuyerInput: object): Promise<RegisterGuestBuyerOutput>
```

## Commerce API Resource

```
POST /commerce/webstores/{webstoreId}/accounts/{accountId}/actions/register-guest-buyer
```

`registerGuestBuyer` uses this [Commerce API resource](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_commerce_webstore_accounts_register_guest_buyer.htm).

## Parameters

- `webstoreId`—(Required) The ID of the webstore. The ID prefix is `0ZE`.
- `accountId`—(Required) The ID of the account to register as a guest buyer. The ID prefix is `001`.
- `version`—(Required) The API version for the adapter, for example, `v62.0`. Without this parameter, the call doesn't fire.
- `registerGuestBuyerInput`—(Optional) The request body. Pass an empty object `{}` when no fields are required.

## Returns

A `Promise` that resolves with a `RegisterGuestBuyerOutput` object with these fields:

- `success`—Indicates whether the registration was successful. Check this field even when the `Promise` resolves, because it can be `false` without the call throwing an error.
- `errors`—A list of errors if the registration failed. Each error has these fields:
  - `errorCode`—A machine-readable error code.
  - `message`—A human-readable error message.
  - `errorEntityId`—The ID of the entity the error relates to, when applicable.

## Usage

`registerGuestBuyer` is an imperative function, not a `@wire` adapter. It performs a mutation and must be called in response to a user action.

```javascript
import { LightningElement, api } from 'lwc';
import { registerGuestBuyer } from 'lightning/commerceRegisterGuestBuyerApi';

export default class RegisterGuestBuyerExample extends LightningElement {
  @api webstoreId;
  @api accountId;

  async handleRegister() {
    try {
      const result = await registerGuestBuyer({
        webstoreId: this.webstoreId,
        accountId: this.accountId,
        version: 'v62.0',
        registerGuestBuyerInput: {},
      });

      if (result.success) {
        console.log('Guest buyer registered successfully');
      } else {
        console.error('Registration failed:', result.errors);
      }
    } catch (error) {
      console.error('Error registering guest buyer:', error);
    }
  }
}
```

## Error Handling

Always check the `success` field on the resolved value. A resolved `Promise` doesn't guarantee a successful registration. If the call itself fails, the `Promise` rejects with an error.

---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c3abc91c8169a2906fcf4b695c04b8199947edbf3cb19e3496ce8632f882b28b
title: PreferenceCenterToken Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/classes/apex-connectapi-preferencecentertoken-static-methods.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-preferencecentertoken-static-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dc20a49293e5cc9e27d1316a99e2c16a28d97b8e5ce3f91273fd97bbf59230d9
products:
  - Salesforce Platform
---

# PreferenceCenterToken Class

## Namespace

[ConnectApi](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-classes-connect-api.md)

## PreferenceCenterToken Methods

These methods are for `PreferenceCenterToken`. All methods are static.

- **[decodeToken(decodeTokenInputRepresentation)](#decodetokendecodetokeninputrepresentation)**


    Decode a Preference Manager token.

### `decodeToken(decodeTokenInputRepresentation)`

Decode a Preference Manager token.

#### API Version

67.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.DecodeTokenResult decodeToken(ConnectApi.DecodeTokenInput decodeTokenInputRepresentation)`


#### Parameters

- _decodeTokenInputRepresentation_

  - : Type: [`ConnectApi.DecodeTokenInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-decode-token.md)

    A ConnectApi.DecodeTokenInput class containing the encrypted Preference Manager token to decode.

#### Return Value

Type: [`ConnectApi.DecodeTokenResult`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-decode-token-output.md)

#### Usage

Your org must have Preference Manager enabled. Only users with the Decode Preference Manager Token (`DecodePreferenceCenterToken`) permission can decode a Preference Manager token.

#### Example

```apex
ConnectApi.DecodeTokenInput input = new ConnectApi.DecodeTokenInput();
input.token = '<encrypted Preference Manager token>';

ConnectApi.DecodeTokenResult result = ConnectApi.PreferenceCenterToken.decodeToken(input);
```

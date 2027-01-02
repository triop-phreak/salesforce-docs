---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 43352145f857a247d8357da879015d4e0a15cc588a2bfab3df53d0f2f0b33481
title: Class OAuthFinalizedResponse
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.customer.oauth.OAuthFinalizedResponse.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.oauth.OAuthFinalizedResponse.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f986446c83b777b6f1d70ca5492610fad29d94f4a5ae3daadbc59b8257f1af34
products:
  - B2C Commerce
---

# Class OAuthFinalizedResponse

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.customer.oauth.OAuthFinalizedResponse](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.oauth.OAuthFinalizedResponse.md)

Contains the combined responses from the third-party OAuth server when
finalizing the authentication.


Contains both the [OAuthAccessTokenResponse](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.oauth.OAuthAccessTokenResponse.md) 

and the [OAuthUserInfoResponse](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.oauth.OAuthUserInfoResponse.md)



## Property Summary

| Property | Description |
| --- | --- |
| [accessTokenResponse](#accesstokenresponse): [OAuthAccessTokenResponse](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.oauth.OAuthAccessTokenResponse.md) `(read-only)` | Returns the access token response |
| [userInfoResponse](#userinforesponse): [OAuthUserInfoResponse](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.oauth.OAuthUserInfoResponse.md) `(read-only)` | Returns the user info response |

## Constructor Summary

This class does not have a constructor, so you cannot create it directly.
## Method Summary

| Method | Description |
| --- | --- |
| [getAccessTokenResponse](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.oauth.OAuthFinalizedResponse.md#getaccesstokenresponse)() | Returns the access token response |
| [getUserInfoResponse](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.oauth.OAuthFinalizedResponse.md#getuserinforesponse)() | Returns the user info response |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Property Details

### accessTokenResponse
- accessTokenResponse: [OAuthAccessTokenResponse](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.oauth.OAuthAccessTokenResponse.md) `(read-only)`
  - : Returns the access token response


---

### userInfoResponse
- userInfoResponse: [OAuthUserInfoResponse](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.oauth.OAuthUserInfoResponse.md) `(read-only)`
  - : Returns the user info response


---

## Method Details

### getAccessTokenResponse()
- getAccessTokenResponse(): [OAuthAccessTokenResponse](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.oauth.OAuthAccessTokenResponse.md)
  - : Returns the access token response

    **Returns:**
    - the access token response


---

### getUserInfoResponse()
- getUserInfoResponse(): [OAuthUserInfoResponse](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.oauth.OAuthUserInfoResponse.md)
  - : Returns the user info response

    **Returns:**
    - the user info response


---



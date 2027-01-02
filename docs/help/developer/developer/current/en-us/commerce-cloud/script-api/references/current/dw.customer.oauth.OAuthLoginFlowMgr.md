---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: acc7265b827d56c938db74480e73be4bde8ea67228a483a73bbe9169c2df06fa
title: Class OAuthLoginFlowMgr
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.customer.oauth.OAuthLoginFlowMgr.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.oauth.OAuthLoginFlowMgr.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b6d6d4f1ca1b52e94bee5d427e92f09cb63fa9980e7717e395f2acaaae582e07
products:
  - B2C Commerce
---

# Class OAuthLoginFlowMgr

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.customer.oauth.OAuthLoginFlowMgr](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.oauth.OAuthLoginFlowMgr.md)

The OAuthLoginFlowMgr encapsulates interactions with third party
OAuth providers to support the Authorization Code Flow.

The way to use is:

- call [initiateOAuthLogin(String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.oauth.OAuthLoginFlowMgr.md#initiateoauthloginstring)
- redirect the user to the returned link
- when the user authenticates there the server will call back to  a URL configured on the provider's web site
- when processing the request made from the provider's web site  you have two choices - either call the [obtainAccessToken()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.oauth.OAuthLoginFlowMgr.md#obtainaccesstoken)and [obtainUserInfo(String, String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.oauth.OAuthLoginFlowMgr.md#obtainuserinfostring-string)methods one after another separately (gives you more flexibility),  or call the [finalizeOAuthLogin()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.oauth.OAuthLoginFlowMgr.md#finalizeoauthlogin)method which internally  calls the other two (simpler to use).

Sample code for using it:

```
var finalizedResponse : OAuthFinalizedResponse = OAuthLoginFlowMgr.finalizeOAuthLogin();
var userInfo = finalizedResponse.userInfoResponse.userInfo;
```

or:

```
var accessTokenResponse : OAuthAccessTokenResponse = OAuthLoginFlowMgr.obtainAccessToken();
var userInfoResponse : OAuthUserInfoResponse = OAuthLoginFlowMgr.obtainUserInfo(
    accessTokenResponse.oauthProviderId, accessTokenResponse.accessToken);
var userInfo = userInfoResponse.userInfo;
```



## Constructor Summary

| Constructor | Description |
| --- | --- |
| [OAuthLoginFlowMgr](#oauthloginflowmgr)() |  |

## Method Summary

| Method | Description |
| --- | --- |
| static [finalizeOAuthLogin](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.oauth.OAuthLoginFlowMgr.md#finalizeoauthlogin)() | This method works in tandem with the [initiateOAuthLogin(String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.oauth.OAuthLoginFlowMgr.md#initiateoauthloginstring) method. |
| static [initiateOAuthLogin](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.oauth.OAuthLoginFlowMgr.md#initiateoauthloginstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | This method works in tandem with another method - [finalizeOAuthLogin()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.oauth.OAuthLoginFlowMgr.md#finalizeoauthlogin). |
| static [obtainAccessToken](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.oauth.OAuthLoginFlowMgr.md#obtainaccesstoken)() | This method is called internally by [finalizeOAuthLogin()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.oauth.OAuthLoginFlowMgr.md#finalizeoauthlogin). |
| static [obtainUserInfo](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.oauth.OAuthLoginFlowMgr.md#obtainuserinfostring-string)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | This method is called internally by [finalizeOAuthLogin()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.oauth.OAuthLoginFlowMgr.md#finalizeoauthlogin). |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Constructor Details

### OAuthLoginFlowMgr()
- OAuthLoginFlowMgr()
  - : 


---

## Method Details

### finalizeOAuthLogin()
- static finalizeOAuthLogin(): [OAuthFinalizedResponse](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.oauth.OAuthFinalizedResponse.md)
  - : This method works in tandem with the [initiateOAuthLogin(String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.oauth.OAuthLoginFlowMgr.md#initiateoauthloginstring) method.
      After the user has been redirected to the URL returned by that method
      to the external OAuth2 provider and the user has interacted with the provider's
      site, the browser is redirected to a URL configured on the provider's web
      site. This URL should be that of a pipeline that contains
      a script invoking the finalizeOAuthLogin method.
      
      
      At this point the user has either been authenticated by the external provider
      or not (forgot password, or simply refused to provide credentials). If the user
      has been authenticated by the external provider and the provider returns an
      authentication code, this method exchanges the code for a token and with that
      token it requests from the provider the user information specified by the
      configured scope (id, first/last name, email, etc.).
      
      
      
      The method is aggregation of two other methods - [obtainAccessToken()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.oauth.OAuthLoginFlowMgr.md#obtainaccesstoken)
      and [obtainUserInfo(String, String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.oauth.OAuthLoginFlowMgr.md#obtainuserinfostring-string)
      and is provided for convenience. You may want to
      use the two individual methods instead if you need more flexibility.
      
      
      
      This supports the Authorization Code Flow.


    **Returns:**
    - the user info on success, null otherwise


---

### initiateOAuthLogin(String)
- static initiateOAuthLogin(oauthProviderId: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [URLRedirect](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URLRedirect.md)
  - : This method works in tandem with another method - [finalizeOAuthLogin()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.oauth.OAuthLoginFlowMgr.md#finalizeoauthlogin).
      It starts the process of authentication via an external OAuth2 provider. It
      takes one parameter - OAuthProviderId (as configured in the system). Outputs
      an URL pointing to the OAuth2 provider's web page to which the browser should
      redirect to initiate the actual user authentication or NULL if there is an
      invalid configuration or an error occurs.
      The method stores a few key/values in the session
      ([Session.getPrivacy()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Session.md#getprivacy), implementation specific parameters and may change at any time)
      to be picked up by the [finalizeOAuthLogin()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.oauth.OAuthLoginFlowMgr.md#finalizeoauthlogin) method  when the provider redirects back.
      
      
      
      This supports the Authorization Code Flow.


    **Parameters:**
    - oauthProviderId - the OAuth provider id

    **Returns:**
    - URL to redirect to


---

### obtainAccessToken()
- static obtainAccessToken(): [OAuthAccessTokenResponse](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.oauth.OAuthAccessTokenResponse.md)
  - : This method is called internally by [finalizeOAuthLogin()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.oauth.OAuthLoginFlowMgr.md#finalizeoauthlogin).
      There are customer requests to expose a more granular way of
      doing the interactions that finalizeOAuthLogin is currently doing
      with the third party OAuth server to accommodate certain providers.
      
      
      
      This supports the Authorization Code Flow.


    **Returns:**
    - the access token response


---

### obtainUserInfo(String, String)
- static obtainUserInfo(oauthProviderId: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), accessToken: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [OAuthUserInfoResponse](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.oauth.OAuthUserInfoResponse.md)
  - : This method is called internally by [finalizeOAuthLogin()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.oauth.OAuthLoginFlowMgr.md#finalizeoauthlogin).
      There are customer requests to expose a more granular way of
      doing the interactions that finalizeOAuthLogin is currently doing
      with the third party OAuth server to accommodate certain providers.
      
      
      
      This supports the Authorization Code Flow.


    **Parameters:**
    - oauthProviderId - the OAuth provider id
    - accessToken - the OAuth provider's access token

    **Returns:**
    - the user info response


---



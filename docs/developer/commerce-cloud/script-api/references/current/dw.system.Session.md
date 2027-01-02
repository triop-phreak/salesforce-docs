---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 29c6d461c0632e7448bcce1c88812c8ca752ec5587e52cece06153f5bc21fc60
title: Class Session
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.system.Session.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Session.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1ee598679dd218a2e5197aa6f0cad0c3f6e111ca519364637968766e70dc55fd
products:
  - B2C Commerce
---

# Class Session

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.system.Session](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Session.md)

Represents a session in B2C Commerce. The session has some well-defined
attributes like the current authenticated customer or the click stream, but also
supports storing custom values in the session.

The Digital session handling works in the following way:

- A session is created in Digital on the first user click. This is guaranteed even if  B2C Commerce caches the HTML pages. It is not guaranteed when the pages are cached by a CDN.  
- A session is identified with a unique ID, called the session ID.  
- When a session is created, the application server calls the pipeline OnSession-Start. It can  be used to pre-initialize the session, before the actual request hits the server.  
- Digital uses session stickiness and always routes requests within a single session to the same  application server.  
- Session data is also stored in a persistent location.  
- In case of a fail-over situation, requests are re-routed to another application server, which then  loads the session data from the persistent storage.  
- There are two session timeouts. A soft timeout occurs 30 minutes after the last request has been made.  The soft timeout logs out and clears all privacy data, but it is still possible to use the session ID  to reopen the session. A hard timeout renders a session ID invalid after six hours, even if the session  is still in use. The hard timeout prevents a session from being reopened. For example, if the session ID  is pasted into a URL after the hard timeout, the session doesn't reopen.  


Certain rules apply for what and how much data can be stored in a session:

- All primitive types (boolean, number, string, Number, String, Boolean, Date) are supported.  
- All B2C Commerce value types (Money, Quantity, Decimal, Calendar) are supported.  
- Strings are limited to 2000 characters.  
- No other types can be stored in a session. In particular, persistent objects,  collections, and scripted objects cannot be stored in a session. B2C Commerce  will report unsupported values with a deprecation message in the log files.  An unsupported value will be stored in the session, but the results are undefined.  Since version compatibility mode 19.10 unsupported types will no longer be accepted,  and an exception will be thrown.  
- There is a 10 KB size limit for the overall serialized session.  



## Property Summary

| Property                                                                                                                 | Description                                                                                      |
| ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ |
| [clickStream](#clickstream): [ClickStream](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.ClickStream.md) `(read-only)`                                          | Returns the current click stream if this is an HTTP session, null otherwise.                     |
| [currency](#currency): [Currency](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Currency.md)                                                                   | Get the currency associated with the current session.                                            |
| [custom](#custom): [CustomAttributes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.CustomAttributes.md) `(read-only)`                                       | Returns the session's custom attributes.                                                         |
| [customer](#customer): [Customer](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.Customer.md) `(read-only)`                                                 | Returns the customer associated with this storefront session.                                    |
| [customerAuthenticated](#customerauthenticated): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`                            | Identifies whether the customer associated with this session  is authenticated.                  |
| [customerExternallyAuthenticated](#customerexternallyauthenticated): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`        | Identifies whether the customer associated with this session  is externally authenticated.       |
| [forms](#forms): [Forms](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.Forms.md) `(read-only)`                                                                  | Returns the forms object that provides access to all current forms of a customer in the session. |
| [lastReceivedSourceCodeInfo](#lastreceivedsourcecodeinfo): [SourceCodeInfo](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.SourceCodeInfo.md) `(read-only)` | Returns information on the last source code handled by the session.                              |
| [privacy](#privacy): [CustomAttributes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.CustomAttributes.md) `(read-only)`                                     | Returns the session's custom privacy attributes.                                                 |
| [sessionID](#sessionid): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`                                                      | Returns the unique session id.                                                                   |
| [sourceCodeInfo](#sourcecodeinfo): [SourceCodeInfo](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.SourceCodeInfo.md) `(read-only)`                         | Returns information on the session's active source-code.                                         |
| [trackingAllowed](#trackingallowed): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)                                                      | Returns whether the tracking allowed flag is set in the session.                                 |
| [userAuthenticated](#userauthenticated): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`                                    | Identifies whether the agent user associated with this session  is authenticated.                |
| [userName](#username): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`                                                        | Returns the current agent user name associated with this session.                                |

## Constructor Summary

This class does not have a constructor, so you cannot create it directly.
## Method Summary

| Method                                                                                               | Description                                                                                                              |
| ---------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| [agentSessionInit](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Session.md#agentsessioninitstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))        | Bridges this shopper's storefront session into the paired Salesforce Core org during Agentforce  session initialization. |
| [generateGuestSessionSignature](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Session.md#generateguestsessionsignature)()                | Generates a new guest session signature.                                                                                 |
| [generateRegisteredSessionSignature](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Session.md#generateregisteredsessionsignature)()      | Generates a new registered session signature.                                                                            |
| [getClickStream](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Session.md#getclickstream)()                                              | Returns the current click stream if this is an HTTP session, null otherwise.                                             |
| [getCurrency](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Session.md#getcurrency)()                                                    | Get the currency associated with the current session.                                                                    |
| [getCustom](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Session.md#getcustom)()                                                        | Returns the session's custom attributes.                                                                                 |
| [getCustomer](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Session.md#getcustomer)()                                                    | Returns the customer associated with this storefront session.                                                            |
| [getForms](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Session.md#getforms)()                                                          | Returns the forms object that provides access to all current forms of a customer in the session.                         |
| [getLastReceivedSourceCodeInfo](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Session.md#getlastreceivedsourcecodeinfo)()                | Returns information on the last source code handled by the session.                                                      |
| [getPrivacy](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Session.md#getprivacy)()                                                      | Returns the session's custom privacy attributes.                                                                         |
| [getSessionID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Session.md#getsessionid)()                                                  | Returns the unique session id.                                                                                           |
| [getSourceCodeInfo](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Session.md#getsourcecodeinfo)()                                        | Returns information on the session's active source-code.                                                                 |
| [getUserName](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Session.md#getusername)()                                                    | Returns the current agent user name associated with this session.                                                        |
| [isCustomerAuthenticated](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Session.md#iscustomerauthenticated)()                            | Identifies whether the customer associated with this session  is authenticated.                                          |
| [isCustomerExternallyAuthenticated](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Session.md#iscustomerexternallyauthenticated)()        | Identifies whether the customer associated with this session  is externally authenticated.                               |
| [isTrackingAllowed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Session.md#istrackingallowed)()                                        | Returns whether the tracking allowed flag is set in the session.                                                         |
| [isUserAuthenticated](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Session.md#isuserauthenticated)()                                    | Identifies whether the agent user associated with this session  is authenticated.                                        |
| [setCurrency](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Session.md#setcurrencycurrency)([Currency](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Currency.md))             | Sets the session currency.                                                                                               |
| [setSourceCode](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Session.md#setsourcecodestring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))              | Applies the specified source code to the current session and basket.                                                     |
| [setTrackingAllowed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Session.md#settrackingallowedboolean)([Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)) | Sets the tracking allowed flag for the session.                                                                          |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Property Details

### clickStream
- clickStream: [ClickStream](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.ClickStream.md) `(read-only)`
  - : Returns the current click stream if this is an HTTP session, null otherwise.


---

### currency
- currency: [Currency](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Currency.md)
  - : Get the currency associated with the current session. The session
      currency is established at session construction time and is typically
      equal to the site default currency. In the case of a multi-currency site,
      the session currency may be different than the site default currency.



---

### custom
- custom: [CustomAttributes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.CustomAttributes.md) `(read-only)`
  - : Returns the session's custom attributes. The
      attributes are stored for the lifetime of the session and are not
      cleared when the customer logs out.



---

### customer
- customer: [Customer](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.Customer.md) `(read-only)`
  - : Returns the customer associated with this storefront session. The method
      always returns `null` if called for a non-storefront session
      (e.g., within a job or within Business Manager). For a storefront
      session, the method always returns a customer. The returned customer
      may be anonymous if the customer could not be identified via the
      customer cookie.



---

### customerAuthenticated
- customerAuthenticated: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : Identifies whether the customer associated with this session
      is authenticated. This call is equivalent to customer.isAuthenticated().



---

### customerExternallyAuthenticated
- customerExternallyAuthenticated: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : Identifies whether the customer associated with this session
      is externally authenticated.



---

### forms
- forms: [Forms](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.Forms.md) `(read-only)`
  - : Returns the forms object that provides access to all current forms of a customer in the session.


---

### lastReceivedSourceCodeInfo
- lastReceivedSourceCodeInfo: [SourceCodeInfo](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.SourceCodeInfo.md) `(read-only)`
  - : Returns information on the last source code handled by the session.
      This may or may not be the session's active source code, e.g., the
      last received source code was inactive and therefore was not
      set as the session's active source code.



---

### privacy
- privacy: [CustomAttributes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.CustomAttributes.md) `(read-only)`
  - : Returns the session's custom privacy attributes.
      The attributes are stored for the lifetime of the session and are
      automatically cleared when the customer logs out.



---

### sessionID
- sessionID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the unique session id. This can safely be used as an identifier
      against external systems.



---

### sourceCodeInfo
- sourceCodeInfo: [SourceCodeInfo](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.SourceCodeInfo.md) `(read-only)`
  - : Returns information on the session's active source-code.


---

### trackingAllowed
- trackingAllowed: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Returns whether the tracking allowed flag is set in the session.
      The value for newly created sessions defaults to the Site Preference "TrackingAllowed" unless
      a cookie named "dw\_dnt" is found in which case the cookie value takes precedence.



---

### userAuthenticated
- userAuthenticated: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : Identifies whether the agent user associated with this session
      is authenticated.



---

### userName
- userName: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the current agent user name associated with this session.
      
      
      **Note:** this class allows access to sensitive security-related data.
      Pay special attention to PCI DSS v3 requirements 2, 4, and 12.



---

## Method Details

### agentSessionInit(String)
- agentSessionInit(sessionInitKey: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [Status](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Status.md)
  - : Bridges this shopper's storefront session into the paired Salesforce Core org during Agentforce
      session initialization.
      
      
      When a shopper starts an agent conversation, the shopper's storefront session must be linked to the corresponding
      session in the paired Salesforce Core org so the agent can act on the shopper's behalf. This method performs that
      link in-process: given a session init key issued by the Core org, it posts this session to the org's identity
      bridge, resolving the shopper's credentials, the target endpoint, and the storefront custom domain in-process from
      the active storefront request and the trust pairing configuration. The storefront cartridge therefore does not
      need to read those credentials itself or make its own outbound call to the Shopper Agents API, and only supplies
      the session init key.
      
      
      
      
      This method is only meaningful when a trust pairing (ANC) with a Salesforce Core org has been established and the
      shopper is authenticated via Shopper Login and API Access Service (SLAS) hybrid authentication. It does not throw
      for expected failure conditions: it returns an error [Status](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Status.md) when the session cannot be bridged - for
      example when the trust pairing is not established, the shopper's session credentials cannot be resolved, or the
      bridge endpoint rejects the request - so callers can degrade gracefully. On success it returns an OK status. The
      error status carries a code identifying the failure category (for example `ANC_NOT_ESTABLISHED`,
      `MISSING_SHOPPER_TOKENS`, or `BRIDGE_REJECTED`); when the bridge endpoint itself rejected
      the request the observed HTTP status code is available under the `httpStatus` detail.
      
      
      
      
      For more details on Hybrid Authentication for hybrid storefronts please refer to:
      [Hybrid
      Authentication](https://developer.salesforce.com/docs/commerce/commerce-api/guide/hybrid-auth.html)


    **Parameters:**
    - sessionInitKey - the session init key issued by the Salesforce Core org

    **Returns:**
    - an OK [Status](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Status.md) when the shopper session is successfully bridged; otherwise an error status whose
              code identifies the failure category



---

### generateGuestSessionSignature()
- generateGuestSessionSignature(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Generates a new guest session signature.
      
      
      This is intended for guest authentication with the Shopper Login and API Access Service (SLAS).


    **Returns:**
    - A new signed session token.


---

### generateRegisteredSessionSignature()
- generateRegisteredSessionSignature(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Generates a new registered session signature.
      
      
      This is intended for use with registered session-bridge call of Shopper Login and API Access Service (SLAS).


    **Returns:**
    - A new signed session token for registered dwsid.


---

### getClickStream()
- getClickStream(): [ClickStream](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.ClickStream.md)
  - : Returns the current click stream if this is an HTTP session, null otherwise.

    **Returns:**
    - the current click stream if this is an HTTP session, null otherwise.


---

### getCurrency()
- getCurrency(): [Currency](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Currency.md)
  - : Get the currency associated with the current session. The session
      currency is established at session construction time and is typically
      equal to the site default currency. In the case of a multi-currency site,
      the session currency may be different than the site default currency.


    **Returns:**
    - the currency associated with this storefront session, never null.


---

### getCustom()
- getCustom(): [CustomAttributes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.CustomAttributes.md)
  - : Returns the session's custom attributes. The
      attributes are stored for the lifetime of the session and are not
      cleared when the customer logs out.


    **Returns:**
    - the session's custom attributes.


---

### getCustomer()
- getCustomer(): [Customer](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.Customer.md)
  - : Returns the customer associated with this storefront session. The method
      always returns `null` if called for a non-storefront session
      (e.g., within a job or within Business Manager). For a storefront
      session, the method always returns a customer. The returned customer
      may be anonymous if the customer could not be identified via the
      customer cookie.


    **Returns:**
    - the customer associated with this storefront session.


---

### getForms()
- getForms(): [Forms](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.Forms.md)
  - : Returns the forms object that provides access to all current forms of a customer in the session.

    **Returns:**
    - the forms.


---

### getLastReceivedSourceCodeInfo()
- getLastReceivedSourceCodeInfo(): [SourceCodeInfo](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.SourceCodeInfo.md)
  - : Returns information on the last source code handled by the session.
      This may or may not be the session's active source code, e.g., the
      last received source code was inactive and therefore was not
      set as the session's active source code.


    **Returns:**
    - source code information for the last received source code.


---

### getPrivacy()
- getPrivacy(): [CustomAttributes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.CustomAttributes.md)
  - : Returns the session's custom privacy attributes.
      The attributes are stored for the lifetime of the session and are
      automatically cleared when the customer logs out.


    **Returns:**
    - the session's custom privacy attributes.


---

### getSessionID()
- getSessionID(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the unique session id. This can safely be used as an identifier
      against external systems.


    **Returns:**
    - the unique identifier for the session.


---

### getSourceCodeInfo()
- getSourceCodeInfo(): [SourceCodeInfo](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.SourceCodeInfo.md)
  - : Returns information on the session's active source-code.

    **Returns:**
    - the session's source-code information.


---

### getUserName()
- getUserName(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the current agent user name associated with this session.
      
      
      **Note:** this class allows access to sensitive security-related data.
      Pay special attention to PCI DSS v3 requirements 2, 4, and 12.


    **Returns:**
    - the current agent user name associated with this session.


---

### isCustomerAuthenticated()
- isCustomerAuthenticated(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Identifies whether the customer associated with this session
      is authenticated. This call is equivalent to customer.isAuthenticated().


    **Returns:**
    - true if the customer is authenticated, false otherwise.


---

### isCustomerExternallyAuthenticated()
- isCustomerExternallyAuthenticated(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Identifies whether the customer associated with this session
      is externally authenticated.


    **Returns:**
    - true if the customer is authenticated, false otherwise.


---

### isTrackingAllowed()
- isTrackingAllowed(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Returns whether the tracking allowed flag is set in the session.
      The value for newly created sessions defaults to the Site Preference "TrackingAllowed" unless
      a cookie named "dw\_dnt" is found in which case the cookie value takes precedence.


    **Returns:**
    - true if the tracking allowed flag is set in the session, false otherwise.


---

### isUserAuthenticated()
- isUserAuthenticated(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Identifies whether the agent user associated with this session
      is authenticated.


    **Returns:**
    - true if the agent user is authenticated, false otherwise.


---

### setCurrency(Currency)
- setCurrency(newCurrency: [Currency](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Currency.md)): void
  - : Sets the session currency.

    **Parameters:**
    - newCurrency - the new currency to use. Must not be null. Method will             throw an exception if a currency not allowed by the current site             is passed.


---

### setSourceCode(String)
- setSourceCode(sourceCode: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [Status](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Status.md)
  - : Applies the specified source code to the current session and basket. This API processes the source code exactly as if it
      were supplied on the URL query string, with the additional benefit of returning error information. If no input
      parameter is passed, then the active source code in the session and basket is removed. If a basket exists, and the modification fails,
      then the session is not written to either. This method may open and commit a transaction, if none is currently active.


    **Parameters:**
    - sourceCode - the source code to set as active in the session and basket. If a null parameter is passed, then the active             source code in the session is removed.

    **Returns:**
    - an OK status if the source code was applied, otherwise an ERROR status. In the latter case, the possible
              error codes are: CODE\_INVALID and CODE\_INACTIVE. See documentation for
              [SourceCodeStatusCodes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.SourceCodeStatusCodes.md) for further descriptions.



---

### setTrackingAllowed(Boolean)
- setTrackingAllowed(trackingAllowed: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)): void
  - : Sets the tracking allowed flag for the session. If tracking is not allowed, multiple services
      depending on tracking will be restricted or disabled: Predictive Intelligence recommendations,
      Active Data, Analytics of the customer behavior in the storefront.
      Additionally, collected clicks in the session click stream will be cleared.
      Setting this property to either value also results in setting a session-scoped cookie named "dw\_dnt"
      (1=DoNotTrack; 0=Track)


    **Parameters:**
    - trackingAllowed - true if tracking is allowed, false otherwise.


---



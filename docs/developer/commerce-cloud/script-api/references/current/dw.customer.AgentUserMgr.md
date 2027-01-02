---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a76ec9ac599966de8e021f13a31a01dccb62ab550dbecdb425a657645ccdd191
title: Class AgentUserMgr
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.customer.AgentUserMgr.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.AgentUserMgr.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8b8b06d55f20447565c8fc56d8311b36cf830b9341b97c4e66d68ea853cef9d0
products:
  - B2C Commerce
---

# Class AgentUserMgr

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.customer.AgentUserMgr](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.AgentUserMgr.md)

Provides helper methods for handling agent user functionality (login and logout)
Pay attention to appropriate legal and regulatory requirements related to this functionality.



## Constructor Summary

This class does not have a constructor, so you cannot create it directly.
## Method Summary

| Method | Description |
| --- | --- |
| static [loginAgentUser](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.AgentUserMgr.md#loginagentuserstring-string)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Logs in an agent user (which for example is authorized to login on-behalf of a customer for  instance to place an order). |
| static [loginOnBehalfOfCustomer](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.AgentUserMgr.md#loginonbehalfofcustomercustomer)([Customer](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.Customer.md)) | This method logs the specified customer into the current session if the  current agent user has the functional permission 'Login\_On\_Behalf' in the  current site. |
| static [logoutAgentUser](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.AgentUserMgr.md#logoutagentuser)() | Performs a logout of the agent user and the current customer which are attached to the current session. |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Method Details

### loginAgentUser(String, String)
- static loginAgentUser(login: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), password: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [Status](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Status.md)
  - : Logs in an agent user (which for example is authorized to login on-behalf of a customer for
      instance to place an order). The login is only allowed during a secure protocol
      request (https) and only in the storefront context. The user must have the permission 'Login\_Agent'.
      
      When the login is successful, a new session will be created. Any objects that need
      to be preserved in the session need to bet set on the session afterwards.
      
      A Status object is returned which signals whether the login was successful or not.
      In case of a login failure the status object contains the reason for this.
      See [AgentUserStatusCodes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.AgentUserStatusCodes.md) for more information.


    **Parameters:**
    - login - the login name for the agent user.
    - password - the password for the agent user.

    **Returns:**
    - the login status (OK if successful, error code otherwise).


---

### loginOnBehalfOfCustomer(Customer)
- static loginOnBehalfOfCustomer(customer: [Customer](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.Customer.md)): [Status](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Status.md)
  - : This method logs the specified customer into the current session if the
      current agent user has the functional permission 'Login\_On\_Behalf' in the
      current site.
      
      The dwcustomer cookie will not be set.
      The login is only allowed during a secure protocol request (https).
      A Status object is returned indicating whether the login was successful or not (and indicating the
      failure reason). See [AgentUserStatusCodes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.AgentUserStatusCodes.md) for more information.
      Error conditions include:
      
      - if the method is not called in the storefront context
      - if the given customer is not a registered customer (anonymous)
      - if the given customer is not registered for the current site
      - if the given customer is disabled
      - if there is no agent user at the current session
      - if the agent user is not logged in
      - if the agent user has not the functional permission 'Login\_On\_Behalf'


    **Parameters:**
    - customer - The customer, which should be logged instead of the agent user

    **Returns:**
    - the login status (OK if successful, error code otherwise).


---

### logoutAgentUser()
- static logoutAgentUser(): [Status](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Status.md)
  - : Performs a logout of the agent user and the current customer which are attached to the current session.
      The logout is only allowed during a secure protocol request (https) and only in the storefront context.


    **Returns:**
    - the logout status (OK if successful, error code otherwise).


---



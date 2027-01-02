---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4d203c7c4d79e9cc352e0681607722f2f9fc218d3fc36040c54e13a2888ab665
title: Class System
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.system.System.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.System.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d954cec6a4a9aa61c863553c7b308344f80cacfb901e15bc46f18caa4fbbf062
products:
  - B2C Commerce
---

# Class System

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.system.System](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.System.md)

Represents the Commerce Cloud Digital server instance. An application server instance is configured to be of one of three types,
"development system", "staging system" or "production system".



## Constant Summary

| Constant                                                                    | Description                        |
| --------------------------------------------------------------------------- | ---------------------------------- |
| [DEVELOPMENT_SYSTEM](#development_system): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 0 | Represents the development system. |
| [PRODUCTION_SYSTEM](#production_system): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 2   | Represents the production system.  |
| [STAGING_SYSTEM](#staging_system): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 1         | Represents the staging system.     |

## Property Summary

| Property                                                                                                   | Description                                                                                                                                                                  |
| ---------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [calendar](#calendar): [Calendar](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Calendar.md) `(read-only)`                                       | Returns a new Calendar object in the time zone of the  current instance.                                                                                                     |
| [compatibilityMode](#compatibilitymode): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)`                        | Returns the compatibility mode of the custom code version that is currently active.                                                                                          |
| [instanceHostname](#instancehostname): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`                          | Returns instance hostname.                                                                                                                                                   |
| [instanceTimeZone](#instancetimezone): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`                          | Returns the instance time zone.                                                                                                                                              |
| [instanceType](#instancetype): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)`                                  | Returns the type of the instance.                                                                                                                                            |
| [preferences](#preferences): [OrganizationPreferences](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.OrganizationPreferences.md) `(read-only)` | This method returns a container of all global preferences of this  organization (instance).                                                                                  |
| [salesforceMyDomain](#salesforcemydomain): [URL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URL.md) `(read-only)`                              | Returns the Salesforce My Domain URL configured for the Salesforce organization connected to  this B2C Commerce instance, for example `https://mycompany.my.salesforce.com`. |

## Constructor Summary

This class does not have a constructor, so you cannot create it directly.
## Method Summary

| Method                                                                      | Description                                                                                                                                                                  |
| --------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| static [getCalendar](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.System.md#getcalendar)()                     | Returns a new Calendar object in the time zone of the  current instance.                                                                                                     |
| static [getCompatibilityMode](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.System.md#getcompatibilitymode)()   | Returns the compatibility mode of the custom code version that is currently active.                                                                                          |
| static [getInstanceHostname](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.System.md#getinstancehostname)()     | Returns instance hostname.                                                                                                                                                   |
| static [getInstanceTimeZone](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.System.md#getinstancetimezone)()     | Returns the instance time zone.                                                                                                                                              |
| static [getInstanceType](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.System.md#getinstancetype)()             | Returns the type of the instance.                                                                                                                                            |
| static [getPreferences](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.System.md#getpreferences)()               | This method returns a container of all global preferences of this  organization (instance).                                                                                  |
| static [getSalesforceMyDomain](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.System.md#getsalesforcemydomain)() | Returns the Salesforce My Domain URL configured for the Salesforce organization connected to  this B2C Commerce instance, for example `https://mycompany.my.salesforce.com`. |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Constant Details

### DEVELOPMENT_SYSTEM

- DEVELOPMENT_SYSTEM: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 0
  - : Represents the development system.


---

### PRODUCTION_SYSTEM

- PRODUCTION_SYSTEM: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 2
  - : Represents the production system.


---

### STAGING_SYSTEM

- STAGING_SYSTEM: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 1
  - : Represents the staging system.


---

## Property Details

### calendar
- calendar: [Calendar](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Calendar.md) `(read-only)`
  - : Returns a new Calendar object in the time zone of the
      current instance.



---

### compatibilityMode
- compatibilityMode: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)`
  - : Returns the compatibility mode of the custom code version that is currently active. The compatibility mode is
      returned as a number, e.g. compatibility mode "15.5" is returned as 1505.



---

### instanceHostname
- instanceHostname: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns instance hostname.


---

### instanceTimeZone
- instanceTimeZone: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the instance time zone. The instance time zone is the time zone in which global actions like jobs or
      reporting are specified in the system. Keep in mind that the instance time zone is cached at the current session.
      Changes will affect only new sessions.



---

### instanceType
- instanceType: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)`
  - : Returns the type of the instance. An application server instance is configured to be of one of three types,
      "development system", "staging system" or "production system".
      
      This method returns a constant representing the instance type of **this**
      application server.


    **See Also:**
    - [DEVELOPMENT_SYSTEM](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.System.md#development_system)
    - [PRODUCTION_SYSTEM](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.System.md#production_system)
    - [STAGING_SYSTEM](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.System.md#staging_system)


---

### preferences
- preferences: [OrganizationPreferences](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.OrganizationPreferences.md) `(read-only)`
  - : This method returns a container of all global preferences of this
      organization (instance).



---

### salesforceMyDomain
- salesforceMyDomain: [URL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URL.md) `(read-only)`
  - : Returns the Salesforce My Domain URL configured for the Salesforce organization connected to
      this B2C Commerce instance, for example `https://mycompany.my.salesforce.com`. The
      returned value is the complete URL, not only the My Domain name or hostname. Its host reflects
      the connected Salesforce organization's environment.



---

## Method Details

### getCalendar()
- static getCalendar(): [Calendar](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Calendar.md)
  - : Returns a new Calendar object in the time zone of the
      current instance.


    **Returns:**
    - a Calendar object in the time zone of the
              instance.



---

### getCompatibilityMode()
- static getCompatibilityMode(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the compatibility mode of the custom code version that is currently active. The compatibility mode is
      returned as a number, e.g. compatibility mode "15.5" is returned as 1505.


    **Returns:**
    - The currently active compatibility mode.


---

### getInstanceHostname()
- static getInstanceHostname(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns instance hostname.

    **Returns:**
    - instance hostname.


---

### getInstanceTimeZone()
- static getInstanceTimeZone(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the instance time zone. The instance time zone is the time zone in which global actions like jobs or
      reporting are specified in the system. Keep in mind that the instance time zone is cached at the current session.
      Changes will affect only new sessions.


    **Returns:**
    - the instance time zone.


---

### getInstanceType()
- static getInstanceType(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the type of the instance. An application server instance is configured to be of one of three types,
      "development system", "staging system" or "production system".
      
      This method returns a constant representing the instance type of **this**
      application server.


    **Returns:**
    - the instance type of the application server where this method was
              called.


    **See Also:**
    - [DEVELOPMENT_SYSTEM](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.System.md#development_system)
    - [PRODUCTION_SYSTEM](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.System.md#production_system)
    - [STAGING_SYSTEM](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.System.md#staging_system)


---

### getPreferences()
- static getPreferences(): [OrganizationPreferences](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.OrganizationPreferences.md)
  - : This method returns a container of all global preferences of this
      organization (instance).


    **Returns:**
    - a preferences object containing all global system and custom
              preferences of this instance



---

### getSalesforceMyDomain()
- static getSalesforceMyDomain(): [URL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URL.md)
  - : Returns the Salesforce My Domain URL configured for the Salesforce organization connected to
      this B2C Commerce instance, for example `https://mycompany.my.salesforce.com`. The
      returned value is the complete URL, not only the My Domain name or hostname. Its host reflects
      the connected Salesforce organization's environment.


    **Returns:**
    - the Salesforce My Domain URL, or `null` if no Salesforce organization is
              connected or its URL is unavailable



---



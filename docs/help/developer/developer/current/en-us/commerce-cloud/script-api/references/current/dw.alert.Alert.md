---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4227d74a575c36d74eeb022611139e18b9772dd0afa55e6ef97256050c26dab3
title: Class Alert
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.alert.Alert.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.alert.Alert.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d515c79b119295497cf8289ae409ba4381f3a638d1210f95d66d6e74621017df
products:
  - B2C Commerce
---

# Class Alert

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.alert.Alert](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.alert.Alert.md)

This class represents a single system alert to be shown to a Business Manager user.


## Constant Summary

| Constant | Description |
| --- | --- |
| [PRIORITY_ACTION](#priority_action): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "ACTION" | String constant to denote the 'action required' priority. |
| [PRIORITY_INFO](#priority_info): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "INFO" | String constant to denote the 'informational' priority. |
| [PRIORITY_WARN](#priority_warn): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "WARN" | String constant to denote the 'warning' priority. |

## Property Summary

| Property | Description |
| --- | --- |
| [alertDescriptorID](#alertdescriptorid): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the ID of the referenced alert description. |
| [contextObjectID](#contextobjectid): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the ID of the referenced context object (or null, if no context object is assigned to this alert). |
| [displayMessage](#displaymessage): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Resolves the display message to be shown. |
| [priority](#priority): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the priority assigned to the message. |
| [remediationURL](#remediationurl): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | The URL of the page where the user can resolve the alert, as provided in the  'alerts.json' descriptor file. |

## Constructor Summary

This class does not have a constructor, so you cannot create it directly.
## Method Summary

| Method | Description |
| --- | --- |
| [getAlertDescriptorID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.alert.Alert.md#getalertdescriptorid)() | Returns the ID of the referenced alert description. |
| [getContextObjectID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.alert.Alert.md#getcontextobjectid)() | Returns the ID of the referenced context object (or null, if no context object is assigned to this alert). |
| [getDisplayMessage](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.alert.Alert.md#getdisplaymessage)() | Resolves the display message to be shown. |
| [getPriority](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.alert.Alert.md#getpriority)() | Returns the priority assigned to the message. |
| [getRemediationURL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.alert.Alert.md#getremediationurl)() | The URL of the page where the user can resolve the alert, as provided in the  'alerts.json' descriptor file. |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Constant Details

### PRIORITY_ACTION

- PRIORITY_ACTION: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "ACTION"
  - : String constant to denote the 'action required' priority.


---

### PRIORITY_INFO

- PRIORITY_INFO: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "INFO"
  - : String constant to denote the 'informational' priority.


---

### PRIORITY_WARN

- PRIORITY_WARN: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "WARN"
  - : String constant to denote the 'warning' priority.


---

## Property Details

### alertDescriptorID
- alertDescriptorID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the ID of the referenced alert description.


---

### contextObjectID
- contextObjectID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the ID of the referenced context object (or null, if no context object is assigned to this alert).


---

### displayMessage
- displayMessage: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Resolves the display message to be shown.
      It refers to the message resource ID specified in the alert descriptor file ("message-resource-id") and the message provided
      by the 'alerts.properties' resource bundle.
      When the referenced message contains parameter placeholders (such as '{0}' and '{1}') they are replaced by the parameters stored with the alert.



---

### priority
- priority: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the priority assigned to the message.
      One of the string constants defined in this class (PRIORITY\_INFO, PRIORITY\_WARN, PRIORITY\_ACTION).



---

### remediationURL
- remediationURL: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : The URL of the page where the user can resolve the alert, as provided in the
      'alerts.json' descriptor file.



---

## Method Details

### getAlertDescriptorID()
- getAlertDescriptorID(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the ID of the referenced alert description.

    **Returns:**
    - the ID of the referenced alert description


---

### getContextObjectID()
- getContextObjectID(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the ID of the referenced context object (or null, if no context object is assigned to this alert).

    **Returns:**
    - the ID of the referenced context object


---

### getDisplayMessage()
- getDisplayMessage(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Resolves the display message to be shown.
      It refers to the message resource ID specified in the alert descriptor file ("message-resource-id") and the message provided
      by the 'alerts.properties' resource bundle.
      When the referenced message contains parameter placeholders (such as '{0}' and '{1}') they are replaced by the parameters stored with the alert.


    **Returns:**
    - the display message


---

### getPriority()
- getPriority(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the priority assigned to the message.
      One of the string constants defined in this class (PRIORITY\_INFO, PRIORITY\_WARN, PRIORITY\_ACTION).


    **Returns:**
    - the priority


---

### getRemediationURL()
- getRemediationURL(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : The URL of the page where the user can resolve the alert, as provided in the
      'alerts.json' descriptor file.


    **Returns:**
    - the remediation URL


---



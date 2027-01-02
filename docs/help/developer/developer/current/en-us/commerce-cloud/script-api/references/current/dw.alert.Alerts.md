---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fd3812b6f2c0b7137d55379acc0a5d0e2899a396f9a530964bd66669f324b9a9
title: Class Alerts
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.alert.Alerts.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.alert.Alerts.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b708eac2a187f942169a1e0114057336c330bc63b2d5e63d8b115327b029e27e
products:
  - B2C Commerce
---

# Class Alerts

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.alert.Alerts](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.alert.Alerts.md)


Allow creation, removal, re-validation and retrieval of alerts that might get visible to Business Manager users.


The alerts have to be registered by the 'alerts.json' descriptor file in a cartridge assigned to the Business Manager site.
The descriptor file itself has to be defined in 'package.json' of that cartridge using a property 'alerts' and providing its path
that is relative to the 'package.json'.
The 'alert.json' descriptor files contain the 'alert descriptions', which are referenced by their ID throughout the API.


For example, the 'alerts.json' file could have the following content:


```
{
  "alerts": [
    {
      "alert-id": "missing_org_config",
      "menu-action": "global-prefs_custom_prefs",
      "message-resource-id": "global.missing_org_config",
      "priority": "ACTION",
      "remediation": {
        "pipeline":"GlobalCustomPreferences",
        "start-node":"View"
      }
    },
    {
      "alert-id":"promo_in_past",
      "menu-action":"marketing_promotions",
      "context-object-type":"Promotion",
      "message-resource-id":"promotion.in_the_past",
      "priority":"WARN",
      "remediation": {
        "pipeline":"ViewApplication",
        "start-node":"BM",
        "parameter":"screen=Promotion"
      }
    }
  ]
}
```

The referenced menu actions can be found in the 'bm\_extensions.xml' file of a Business manager extension cartridge
(a sample file containing all current menu entries is provided when creating a new extension cartridge in Studio).



## Constructor Summary

This class does not have a constructor, so you cannot create it directly.
## Method Summary

| Method | Description |
| --- | --- |
| static [addAlert](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.alert.Alerts.md#addalertstring-persistentobject-string)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [PersistentObject](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.PersistentObject.md), [String\[\]](TopLevel.String.md)) | Creates a new alert for the given ID and context object. |
| static [addAlert](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.alert.Alerts.md#addalertstring-string-string)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String\[\]](TopLevel.String.md)) | Creates a new alert for the given ID and ID of the context object. |
| static [addAlert](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.alert.Alerts.md#addalertstring-string)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String\[\]](TopLevel.String.md)) | Creates a new alert for the given ID. |
| static [getAlerts](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.alert.Alerts.md#getalertsstring)([String...](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Retrieves all alerts for a set of alert descriptor ID. |
| static [getAlertsForContextObject](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.alert.Alerts.md#getalertsforcontextobjectpersistentobject-string)([PersistentObject](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.PersistentObject.md), [String...](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Retrieves all alerts for a set of alert descriptor ID and the given context object. |
| static [getAlertsForContextObject](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.alert.Alerts.md#getalertsforcontextobjectstring-string)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String...](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Retrieves all alerts for a set of alert descriptor ID and the given context object ID. |
| static [removeAlert](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.alert.Alerts.md#removealertstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Removes all alerts for the given alert descriptor ID. |
| static [removeAlert](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.alert.Alerts.md#removealertstring-persistentobject)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [PersistentObject](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.PersistentObject.md)) | Removes the alert for the given alert description and context object. |
| static [removeAlert](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.alert.Alerts.md#removealertstring-string)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Removes the alert for the given alert description and context object ID. |
| static [revalidateAlert](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.alert.Alerts.md#revalidatealertstring-function-string)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [Function](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Function.md), [String\[\]](TopLevel.String.md)) | Re-evaluates the process function, and creates or removes the respective alert. |
| static [revalidateAlert](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.alert.Alerts.md#revalidatealertstring-persistentobject-function-string)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [PersistentObject](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.PersistentObject.md), [Function](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Function.md), [String\[\]](TopLevel.String.md)) | Re-evaluates the process function, and creates or removes the respective alert. |
| static [revalidateAlert](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.alert.Alerts.md#revalidatealertstring-object-string-function-string)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [Function](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Function.md), [String\[\]](TopLevel.String.md)) | Re-evaluates the process function, and creates or removes the respective alert. |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Method Details

### addAlert(String, PersistentObject, String[])
- static addAlert(alertDescriptorID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), contextObject: [PersistentObject](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.PersistentObject.md), params: [String\[\]](TopLevel.String.md)): void
  - : Creates a new alert for the given ID and context object.
      If such an alert already exists, no new one is created, and the existing one is not modified.
      Multiple alerts for the same alert descriptor ID may exist, as long as they reference different objects.
      To refer to the same alert afterwards (e.g. to remove the alert) the same object must be provided.


    **Parameters:**
    - alertDescriptorID - the ID of the referenced alert description
    - contextObject - the context object
    - params - parameters which may be shown in the alert message


---

### addAlert(String, String, String[])
- static addAlert(alertDescriptorID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), contextObjectID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), params: [String\[\]](TopLevel.String.md)): void
  - : Creates a new alert for the given ID and ID of the context object.
      If such an alert already exists, no new one is created, and the existing one is not modified.
      Multiple alerts for the same alert descriptor ID may exist, as long as they reference different objects.
      To refer to the same alert afterwards (e.g. to remove it) the same object ID must be provided.
      
      Use this method when the alerts refers to an object which is not a PersistentObject.


    **Parameters:**
    - alertDescriptorID - the ID of the referenced alert description
    - contextObjectID - the ID of the referenced object
    - params - parameters which may be shown in the alert message


---

### addAlert(String, String[])
- static addAlert(alertDescriptorID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), params: [String\[\]](TopLevel.String.md)): void
  - : Creates a new alert for the given ID.
      If such an alert already exists, no new one is created, and the existing one is not modified.


    **Parameters:**
    - alertDescriptorID - the ID of the referenced alert description
    - params - parameters which may be shown in the alert message


---

### getAlerts(String...)
- static getAlerts(alertDescriptorIDs: [String...](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [List](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.List.md)
  - : Retrieves all alerts for a set of alert descriptor ID.

    **Parameters:**
    - alertDescriptorIDs - the IDs of the referenced alert descriptions

    **Returns:**
    - the list of alerts (of type Alert)


---

### getAlertsForContextObject(PersistentObject, String...)
- static getAlertsForContextObject(contextObject: [PersistentObject](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.PersistentObject.md), alertDescriptorIDs: [String...](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [List](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.List.md)
  - : Retrieves all alerts for a set of alert descriptor ID and the given context object.

    **Parameters:**
    - contextObject - the context object
    - alertDescriptorIDs - the IDs of the referenced alert descriptions

    **Returns:**
    - the list of alerts (of type Alert)


---

### getAlertsForContextObject(String, String...)
- static getAlertsForContextObject(contextObjectID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), alertDescriptorIDs: [String...](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [List](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.List.md)
  - : Retrieves all alerts for a set of alert descriptor ID and the given context object ID.

    **Parameters:**
    - contextObjectID - the ID of the referenced object
    - alertDescriptorIDs - the IDs of the referenced alert descriptions

    **Returns:**
    - the list of alerts (of type Alert)


---

### removeAlert(String)
- static removeAlert(alertDescriptorID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Removes all alerts for the given alert descriptor ID. This method will remove also alert referencing
      context objects, as long as they reference the same alert description.


    **Parameters:**
    - alertDescriptorID - the ID of the referenced alert description


---

### removeAlert(String, PersistentObject)
- static removeAlert(alertDescriptorID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), contextObject: [PersistentObject](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.PersistentObject.md)): void
  - : Removes the alert for the given alert description and context object.

    **Parameters:**
    - alertDescriptorID - the ID of the referenced alert description
    - contextObject - the context object


---

### removeAlert(String, String)
- static removeAlert(alertDescriptorID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), contextObjectID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Removes the alert for the given alert description and context object ID.

    **Parameters:**
    - alertDescriptorID - the ID of the referenced alert description
    - contextObjectID - the context object ID


---

### revalidateAlert(String, Function, String[])
- static revalidateAlert(alertDescriptorID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), processFunction: [Function](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Function.md), params: [String\[\]](TopLevel.String.md)): void
  - : Re-evaluates the process function, and creates or removes the respective alert.
      The process function must return true when the alert should be created, and false when it should be removed.
      When the process function states that the alert should be created, but it already exists, it is not created again. Instead, the existing
      alert is updated with the supplied parameters.


    **Parameters:**
    - alertDescriptorID - the ID of the referenced alert description
    - processFunction - the validation function. Must return true when the alert needs to be created.
    - params - parameters which may be shown in the alert message


---

### revalidateAlert(String, PersistentObject, Function, String[])
- static revalidateAlert(alertDescriptorID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), contextObject: [PersistentObject](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.PersistentObject.md), processFunction: [Function](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Function.md), params: [String\[\]](TopLevel.String.md)): void
  - : Re-evaluates the process function, and creates or removes the respective alert. The context object is handed as the only parameter to the process function.
      The process function must return true when the alert should be created, and false when it should be removed.
      When the process function states that the alert should be created, but it already exists, it is not created again. Instead, the existing
      alert is updated with the supplied parameters.


    **Parameters:**
    - alertDescriptorID - the ID of the referenced alert description
    - contextObject - the context object for which the validation is done, might be null
    - processFunction - the validation function. Must return true when the alert needs to be created.
    - params - parameters which may be shown in the alert message


---

### revalidateAlert(String, Object, String, Function, String[])
- static revalidateAlert(alertDescriptorID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), contextObject: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md), contextObjectID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), processFunction: [Function](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Function.md), params: [String\[\]](TopLevel.String.md)): void
  - : Re-evaluates the process function, and creates or removes the respective alert. When the optional
      context object is supplied, it is handed as the only parameter to the process function (if its not supplied,
      no parameter is given to the function).
      The process function must return true when the alert should be created, and false when it should be removed.
      When the process function states that the alert should be created, but it already exists, it is not created again. Instead, the existing
      alert is updated with the supplied parameters.
      Use this variant of the function when the context object is not a persistent object. In this case the ID to be assigned
      to the alert must be supplied as an additional parameter. (Either both the context object and the ID must be provided, or none of them)


    **Parameters:**
    - alertDescriptorID - the ID of the referenced alert description
    - contextObject - the context object for which the validation is done
    - contextObjectID - the id of the context object for which the validation is done (and which is used to add / remove the alert object)
    - processFunction - the validation function. Must return true when the alert needs to be created.
    - params - parameters which may be shown in the alert message


---



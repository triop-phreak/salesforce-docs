---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 48290e526a6b3a50513ac5a1f69aa73c9daf9d9ff82ad7938399709db470207e
title: Class FormAction
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.web.FormAction.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.FormAction.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a4db0bc81b799cb6c35489bfc813dfc5d8ee0692d43ee5dab823797494ebd9c9
products:
  - B2C Commerce
---

# Class FormAction

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.web.FormElement](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.FormElement.md)
    - [dw.web.FormAction](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.FormAction.md)

The FormAction class represents the action in form instance hierarchy.


## Property Summary

| Property | Description |
| --- | --- |
| [description](#description): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the optional description for the action. |
| [label](#label): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the optional label for the action. |
| [object](#object): [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md) `(read-only)` | Returns the object that was bound to the form in which the action  is contained. |
| [submitted](#submitted): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)` | Identifies if the form action was submitted from  the client to the server. |
| [triggered](#triggered): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)` | Identifies that this action is triggerd. |
| [x](#x): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)` | In case of an image button, returns the x coordinate of the last click. |
| [y](#y): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)` | In case of an image button, returns the y coordinate of the last click. |

## Constructor Summary

This class does not have a constructor, so you cannot create it directly.
## Method Summary

| Method | Description |
| --- | --- |
| [getDescription](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.FormAction.md#getdescription)() | Returns the optional description for the action. |
| [getLabel](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.FormAction.md#getlabel)() | Returns the optional label for the action. |
| [getObject](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.FormAction.md#getobject)() | Returns the object that was bound to the form in which the action  is contained. |
| [getX](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.FormAction.md#getx)() | In case of an image button, returns the x coordinate of the last click. |
| [getY](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.FormAction.md#gety)() | In case of an image button, returns the y coordinate of the last click. |
| [isSubmitted](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.FormAction.md#issubmitted)() | Identifies if the form action was submitted from  the client to the server. |
| [isTriggered](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.FormAction.md#istriggered)() | Identifies that this action is triggerd. |

### Methods inherited from class FormElement

[clearFormElement](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.FormElement.md#clearformelement), [getDynamicHtmlName](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.FormElement.md#getdynamichtmlname), [getFormId](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.FormElement.md#getformid), [getHtmlName](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.FormElement.md#gethtmlname), [getParent](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.FormElement.md#getparent), [getValidationResult](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.FormElement.md#getvalidationresult), [invalidateFormElement](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.FormElement.md#invalidateformelement), [invalidateFormElement](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.FormElement.md#invalidateformelementstring), [isValid](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.FormElement.md#isvalid)
### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Property Details

### description
- description: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the optional description for the action. The description could be used
      as tooltip for the action.



---

### label
- label: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the optional label for the action. The label would be typically used
      as button text.



---

### object
- object: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md) `(read-only)`
  - : Returns the object that was bound to the form in which the action
      is contained. The method is a convenience method for getParent().getObject().
      In most cases this is actually the object for which
      the specific action is triggered.



---

### submitted
- submitted: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : Identifies if the form action was submitted from
      the client to the server.



---

### triggered
- triggered: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : Identifies that this action is triggerd. An
      action is only triggered if it was submitted and the constraints, regarding
      a valid form, are met.



---

### x
- x: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)`
  - : In case of an image button, returns the x coordinate of the last click.


---

### y
- y: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)`
  - : In case of an image button, returns the y coordinate of the last click.


---

## Method Details

### getDescription()
- getDescription(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the optional description for the action. The description could be used
      as tooltip for the action.


    **Returns:**
    - the optional description for the action.


---

### getLabel()
- getLabel(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the optional label for the action. The label would be typically used
      as button text.


    **Returns:**
    - the optional label for the action.


---

### getObject()
- getObject(): [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - : Returns the object that was bound to the form in which the action
      is contained. The method is a convenience method for getParent().getObject().
      In most cases this is actually the object for which
      the specific action is triggered.


    **Returns:**
    - the object that was bound to the form in which the action
      is contained.



---

### getX()
- getX(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : In case of an image button, returns the x coordinate of the last click.

    **Returns:**
    - the x coordinate of the last click.


---

### getY()
- getY(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : In case of an image button, returns the y coordinate of the last click.

    **Returns:**
    - the y coordinate of the last click.


---

### isSubmitted()
- isSubmitted(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Identifies if the form action was submitted from
      the client to the server.


    **Returns:**
    - true if the form action was submitted, false otherwise.


---

### isTriggered()
- isTriggered(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Identifies that this action is triggerd. An
      action is only triggered if it was submitted and the constraints, regarding
      a valid form, are met.


    **Returns:**
    - true if the action is triggered, false otherwise.


---



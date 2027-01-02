---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5ce259e32586abc59540a0c320c9fb2ca48ad36b4e7a89de77bb6f86c87da707
title: Class FormGroup
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.web.FormGroup.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.FormGroup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ab21022f901dd22e6d7276303bb3c24e0a20bee5a75c17a4b2b44436d093573e
products:
  - B2C Commerce
---

# Class FormGroup

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.web.FormElement](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.FormElement.md)
    - [dw.web.FormGroup](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.FormGroup.md)

The class is the central class within the whole form handling. It is
the container element for fields and other form elements. A form group
can contain other forms, also called sub-forms.

Access to the elements of a form is provided via an index based access or
via an associative array access. For example, the field "firstname" can be accessed
with the expression "myform.firstname".



## All Known Subclasses
[Form](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.Form.md), [FormList](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.FormList.md), [FormListItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.FormListItem.md)
## Property Summary

| Property | Description |
| --- | --- |
| [childCount](#childcount): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)` | Returns the number of elements in the form. |
| [error](#error): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns a form-wide error message. |
| [object](#object): [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md) `(read-only)` | The object that was bound to this form group. |
| [submittedAction](#submittedaction): [FormAction](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.FormAction.md) `(read-only)` | Returns the action that was submitted with the last request. |
| [triggeredAction](#triggeredaction): [FormAction](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.FormAction.md) `(read-only)` | Returns the action that was triggered with the last request. |

## Constructor Summary

This class does not have a constructor, so you cannot create it directly.
## Method Summary

| Method | Description |
| --- | --- |
| [accept](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.FormGroup.md#accept)() | The method copies the value from a form into the object, which was previously  bound to the form. |
| [copyFrom](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.FormGroup.md#copyfromobject)([Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)) | The method updates the form with the values from the given object.    The method call is basically equivalent to the pipelet UpdateFormWithObject.    The method not only copies the value, it also binds the object to the form. |
| [copyTo](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.FormGroup.md#copytoobject)([Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)) | The method updates the object with the values from the form.    The method call is basically equivalent to the pipelet UpdateObjectWithForm.    The method needs a submitted form. |
| [getChildCount](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.FormGroup.md#getchildcount)() | Returns the number of elements in the form. |
| [getError](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.FormGroup.md#geterror)() | Returns a form-wide error message. |
| [getObject](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.FormGroup.md#getobject)() | The object that was bound to this form group. |
| [getSubmittedAction](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.FormGroup.md#getsubmittedaction)() | Returns the action that was submitted with the last request. |
| [getTriggeredAction](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.FormGroup.md#gettriggeredaction)() | Returns the action that was triggered with the last request. |

### Methods inherited from class FormElement

[clearFormElement](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.FormElement.md#clearformelement), [getDynamicHtmlName](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.FormElement.md#getdynamichtmlname), [getFormId](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.FormElement.md#getformid), [getHtmlName](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.FormElement.md#gethtmlname), [getParent](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.FormElement.md#getparent), [getValidationResult](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.FormElement.md#getvalidationresult), [invalidateFormElement](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.FormElement.md#invalidateformelement), [invalidateFormElement](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.FormElement.md#invalidateformelementstring), [isValid](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.FormElement.md#isvalid)
### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Property Details

### childCount
- childCount: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)`
  - : Returns the number of elements in the form.


---

### error
- error: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns a form-wide error message. If no error message
      is present the method returns null.



---

### object
- object: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md) `(read-only)`
  - : The object that was bound to this form group.


---

### submittedAction
- submittedAction: [FormAction](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.FormAction.md) `(read-only)`
  - : Returns the action that was submitted with the last request. The action is
      set independent whether the form must be valid for this action. The method
      returns null if no action at all was submitted with the last request for this
      form group.



---

### triggeredAction
- triggeredAction: [FormAction](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.FormAction.md) `(read-only)`
  - : Returns the action that was triggered with the last request. An action is
      only marked as triggered if the constraints regarding form validation are
      meet. The method returns null if no action was marked as triggered.



---

## Method Details

### accept()
- accept(): void
  - : The method copies the value from a form into the object, which was previously
      bound to the form. The method is equivalent to the pipelet AcceptForm.
      
      This method is equivalent to the call formgroup.copyFrom( formgroup.object ).



---

### copyFrom(Object)
- copyFrom(obj: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): void
  - : The method updates the form with the values from the given object.
      
      
      
      The method call is basically equivalent to the pipelet UpdateFormWithObject.
      
      
      
      The method not only copies the value, it also binds the object to the form. Binding means that the form keeps the
      information from which objects the values were taken. This can be used for two purposes:
      
      1. for lists it makes it easier in the code to find the associated object, for example in case of a related   action, and
      2. it allows to copy back the values from the form into the object (see [accept()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.FormGroup.md#accept)).
      
      Because of this bind behavior, the operation is also sometimes called a bind-operation.


    **Parameters:**
    - obj - the object from, which the values are read


---

### copyTo(Object)
- copyTo(obj: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): void
  - : The method updates the object with the values from the form.
      
      
      
      The method call is basically equivalent to the pipelet UpdateObjectWithForm.
      
      
      
      The method needs a submitted form. The copyTo call is delegated to the form fields. Each form field than checks
      if its value was submitted as part of the form:
      
      - If this is _true_, the object gets updated with the form field value.
      - If this is _false_, the object will not be updated.
      
      This is the reason why you cannot copy values from one object into another object by using
      [copyFrom(Object)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.FormGroup.md#copyfromobject) and [copyTo(Object)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.FormGroup.md#copytoobject) within the same request (e.g. by one call to a script or
      controller).


    **Parameters:**
    - obj - the object, which is updated from the form


---

### getChildCount()
- getChildCount(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the number of elements in the form.

    **Returns:**
    - the number of elements in the form.


---

### getError()
- getError(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns a form-wide error message. If no error message
      is present the method returns null.


    **Returns:**
    - a form-wide error message or null.


---

### getObject()
- getObject(): [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - : The object that was bound to this form group.

    **Returns:**
    - the bound object.


---

### getSubmittedAction()
- getSubmittedAction(): [FormAction](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.FormAction.md)
  - : Returns the action that was submitted with the last request. The action is
      set independent whether the form must be valid for this action. The method
      returns null if no action at all was submitted with the last request for this
      form group.


    **Returns:**
    - the action that was submitted with the last request or null.


---

### getTriggeredAction()
- getTriggeredAction(): [FormAction](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.FormAction.md)
  - : Returns the action that was triggered with the last request. An action is
      only marked as triggered if the constraints regarding form validation are
      meet. The method returns null if no action was marked as triggered.


    **Returns:**
    - the action that was triggered with the last request.


---



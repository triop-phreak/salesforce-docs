---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0b6045b3522d931e4406d8d50e7e4a8f7089cdb7b4dea9d867eb4db81bb46a2c
title: Class HttpParameterMap
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.web.HttpParameterMap.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.HttpParameterMap.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 42ff7df68380ade3d6972a6b3d7c95bc2ee7db3f45ba2275207e12308918dcf2
products:
  - B2C Commerce
---

# Class HttpParameterMap

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.web.HttpParameterMap](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.HttpParameterMap.md)

A map of HTTP parameters.


## Property Summary

| Property | Description |
| --- | --- |
| [parameterCount](#parametercount): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)` | Returns the number of paramters in this http parameter map. |
| [parameterNames](#parameternames): [Set](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Set.md) `(read-only)` | Returns a collection of all parameter names. |
| [requestBodyAsString](#requestbodyasstring): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the HTTP request body as string (e.g. |

## Constructor Summary

This class does not have a constructor, so you cannot create it directly.
## Method Summary

| Method | Description |
| --- | --- |
| [get](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.HttpParameterMap.md#getobject)([Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)) | Returns the http parameter for the given key or an empty http parameter,  if no parameter is defined for that key. |
| [getParameterCount](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.HttpParameterMap.md#getparametercount)() | Returns the number of paramters in this http parameter map. |
| [getParameterMap](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.HttpParameterMap.md#getparametermapstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Returns a sub-map containing all parameters that start with the given  prefix. |
| [getParameterNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.HttpParameterMap.md#getparameternames)() | Returns a collection of all parameter names. |
| [getRequestBodyAsString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.HttpParameterMap.md#getrequestbodyasstring)() | Returns the HTTP request body as string (e.g. |
| [isParameterSubmitted](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.HttpParameterMap.md#isparametersubmittedstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Identifies if the parameter has been submitted. |
| [processMultipart](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.HttpParameterMap.md#processmultipartfunction)([Function](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Function.md)) | This method can be called to process a form submission for an HTML form  with encoding type "multipart/form-data". |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Property Details

### parameterCount
- parameterCount: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)`
  - : Returns the number of paramters in this http parameter map.


---

### parameterNames
- parameterNames: [Set](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Set.md) `(read-only)`
  - : Returns a collection of all parameter names.


---

### requestBodyAsString
- requestBodyAsString: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the HTTP request body as string (e.g. useful for XML posts). A body
      is only returned if the request is a POST or PUT request and was not send
      with "application/x-www-form-urlencoded" encoding. If the request was send
      with that encoding it is interpreted as form data and the body will be empty.



---

## Method Details

### get(Object)
- get(name: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): [HttpParameter](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.HttpParameter.md)
  - : Returns the http parameter for the given key or an empty http parameter,
      if no parameter is defined for that key. An empty parameter returns
      false for the method isDefined().


    **Parameters:**
    - name - the key whose associated http parameter is to be returned.

    **Returns:**
    - the http parameter or an empty http parameter.


---

### getParameterCount()
- getParameterCount(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the number of paramters in this http parameter map.

    **Returns:**
    - the number parameters.


---

### getParameterMap(String)
- getParameterMap(prefix: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [HttpParameterMap](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.HttpParameterMap.md)
  - : Returns a sub-map containing all parameters that start with the given
      prefix. The prefix will be removed from the parameter names in the returned
      sub-map. For example with the parameters "pre\_P1" and "pre\_p2" a call with
      "pre\_" as parameter will return a HttpParameterMap containing "P1" and "P2".


    **Parameters:**
    - prefix - the prefix to use when creating the sub-map.

    **Returns:**
    - the sub-map containing the target parameters.


---

### getParameterNames()
- getParameterNames(): [Set](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Set.md)
  - : Returns a collection of all parameter names.

    **Returns:**
    - a set of all parameter names


---

### getRequestBodyAsString()
- getRequestBodyAsString(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the HTTP request body as string (e.g. useful for XML posts). A body
      is only returned if the request is a POST or PUT request and was not send
      with "application/x-www-form-urlencoded" encoding. If the request was send
      with that encoding it is interpreted as form data and the body will be empty.


    **Returns:**
    - the http request body


---

### isParameterSubmitted(String)
- isParameterSubmitted(key: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Identifies if the parameter has been submitted.

    **Parameters:**
    - key - the parameter to check.

    **Returns:**
    - true if the parameter has been submitted, false otherwise.


---

### processMultipart(Function)
- processMultipart(callback: [Function](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Function.md)): [LinkedHashMap](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.LinkedHashMap.md)
  - : This method can be called to process a form submission for an HTML form
      with encoding type "multipart/form-data". Such a form can have a mixture
      of "regular" HTML form fields and also file uploads.
      
      
      Form fields are available via [get(Object)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.HttpParameterMap.md#getobject) without calling this method.
      Uploaded files still need to be processed via the passed callback function.
      
      
      This callback function is called for each file upload part in the request.
      The parameters are the field name, the content type and the original file
      name. The function can return either a null, which means that the upload
      of this part should be skipped, or return a dw.io.File instance. If the
      file is an existing directory the system will automatically generate a
      unique file name. If the file is not an existing directory the uploaded
      content will be directly stored into that file. An existing file with the
      same name will be deleted. If the file can't be deleted for whatever reason,
      the upload is stored with a generated unique file name in the indicated directory.
      
      
      An automatically generated file name consists of the the prefix "upload",
      a time stamp, a unique id and the extension tmp. For example:
      "upload\_20070114221535\_bc7H1aOadI9qYaaacovPd3lqna.tmp".
      
      
      ```
      var params : HttpParameterMap = pdict.CurrentHttpParameterMap;
      
      // Get the file name from the first field. This is works because the
      // parameter map is updated before the file part is parsed.
      var files : LinkedHashMap = params.processMultipart( (function( field, ct, oname ){
          return new File( File.IMPEX + "/" + params.firstField );
      }) );
      ```


    **Parameters:**
    - callback - a callback function, which takes the field name, content type and             original file name as input

    **Returns:**
    - a LinkedHashMap where the keys are the actual file names and the values are references to the [File](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.File.md),
              _or_ `null` if this is not a multipart request



---



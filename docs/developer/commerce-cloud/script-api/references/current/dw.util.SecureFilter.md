---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c96c6e28973977e141f654f3033d84a16782e271bba89fb8a984561fa14af38c
title: Class SecureFilter
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.util.SecureFilter.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.SecureFilter.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 62da2124b70f565cab1de28848413f845eeae19291f3c010c8cd63f1a76d609e
products:
  - B2C Commerce
---

# Class SecureFilter

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.util.SecureFilter](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.SecureFilter.md)

SecureFilter contains many methods for manipulating untrusted data Strings
into RFC-Compliant Strings for a given context by removing "bad" data from
the untrusted data.



## Constructor Summary

This class does not have a constructor, so you cannot create it directly.
## Method Summary

| Method | Description |
| --- | --- |
| static [forHtmlContent](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.SecureFilter.md#forhtmlcontentstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | <p>  Filters illegal characters from a given input for use in a general HTML  context. |
| static [forHtmlInDoubleQuoteAttribute](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.SecureFilter.md#forhtmlindoublequoteattributestring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | <p>  Filters illegal characters from a given input for use in an HTML  Attribute guarded by a double quote. |
| static [forHtmlInSingleQuoteAttribute](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.SecureFilter.md#forhtmlinsinglequoteattributestring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | <p>  Filters illegal characters from a given input for use in an HTML  Attribute guarded by a single quote. |
| static [forHtmlUnquotedAttribute](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.SecureFilter.md#forhtmlunquotedattributestring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | <p>  Filters illegal characters from a given input for use in an HTML  Attribute left unguarded. |
| static [forJSONValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.SecureFilter.md#forjsonvaluestring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | <p>  Filters illegal characters from a given input for use in a JSON Object  Value to prevent escaping into a trusted context. |
| static [forJavaScriptInAttribute](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.SecureFilter.md#forjavascriptinattributestring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | <p>  Filters illegal characters from a given input for use in JavaScript  inside an HTML attribute. |
| static [forJavaScriptInBlock](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.SecureFilter.md#forjavascriptinblockstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | <p>  Filters illegal characters from a given input for use in JavaScript  inside an HTML block. |
| static [forJavaScriptInHTML](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.SecureFilter.md#forjavascriptinhtmlstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | <p>  Filters illegal characters from a given input for use in JavaScript  inside an HTML context. |
| static [forJavaScriptInSource](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.SecureFilter.md#forjavascriptinsourcestring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | <p>  Filters illegal characters from a given input for use in JavaScript  inside a JavaScript source file. |
| static [forUriComponent](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.SecureFilter.md#foruricomponentstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | <p>  Filters illegal characters from a given input for use as a component  of a URI. |
| static [forUriComponentStrict](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.SecureFilter.md#foruricomponentstrictstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | <p>  Filters illegal characters from a given input for use as a component  of a URI. |
| static [forXmlCommentContent](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.SecureFilter.md#forxmlcommentcontentstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | <p>  Filters illegal characters from a given input for use in an XML  comments. |
| static [forXmlContent](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.SecureFilter.md#forxmlcontentstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | <p>  Filters illegal characters from a given input for use in a general XML  context. |
| static [forXmlInDoubleQuoteAttribute](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.SecureFilter.md#forxmlindoublequoteattributestring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | <p>  Filters illegal characters from a given input for use in an XML  attribute guarded by a double quote. |
| static [forXmlInSingleQuoteAttribute](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.SecureFilter.md#forxmlinsinglequoteattributestring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | <p>  Filters illegal characters from a given input for use in an XML  attribute guarded by a single quote. |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Method Details

### forHtmlContent(String)
- static forHtmlContent(input: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : 
      
      Filters illegal characters from a given input for use in a general HTML
      context. E.g. text content and text attributes. This method takes the
      UNION of allowed characters among all contexts, so may be more
      imprecise that the more specific contexts. Generally, this method is
      preferred unless you specifically understand the context in which
      untrusted data will be output.
      
      
      
      **Example Usage:**
      
      ```
      <div>${SecureFilter.forHtmlContent(unsafeData)}</div>
      
      <input value="${SecureFilter.forHtmlContent(unsafeData)}" />
      ```
      
      
      **Flow:**
      
      - Allow AlphaNumerics and some Special characters
      - Remove all other characters


    **Parameters:**
    - input - untrusted input to be filtered, if necessary

    **Returns:**
    - a properly filtered string for the given input


---

### forHtmlInDoubleQuoteAttribute(String)
- static forHtmlInDoubleQuoteAttribute(input: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : 
      
      Filters illegal characters from a given input for use in an HTML
      Attribute guarded by a double quote. This method is preferred if you
      understand exactly how the output of this will be used in the HTML
      document.
      
      
      
      **Example Usage:**
      
      ```
      <div id="${SecureFilter.forHtmlInDoubleQuoteAttribute(unsafeData)}"></div>
      ```
      
      
      **Flow:**
      
      - Allow AlphaNumerics and some Special characters
      - Remove all other characters


    **Parameters:**
    - input - untrusted input to be filtered, if necessary

    **Returns:**
    - a properly filtered string for the given input


---

### forHtmlInSingleQuoteAttribute(String)
- static forHtmlInSingleQuoteAttribute(input: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : 
      
      Filters illegal characters from a given input for use in an HTML
      Attribute guarded by a single quote. This method is preferred if you
      understand exactly how the output of this will be used in the HTML
      document.
      
      
      
      **Example Usage:**
      
      ```
      <div id='${SecureFilter.forHtmlInSingleQuoteAttribute(unsafeData)}'></div>
      ```
      
      
      **Flow:**
      
      - Allow AlphaNumerics and some Special characters
      - Remove all other characters


    **Parameters:**
    - input - untrusted input to be filterd, if necessary

    **Returns:**
    - a properly filtered string for the given input


---

### forHtmlUnquotedAttribute(String)
- static forHtmlUnquotedAttribute(input: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : 
      
      Filters illegal characters from a given input for use in an HTML
      Attribute left unguarded. This method is preferred if you understand
      exactly how the output of this will be used in the HTML document.
      
      
      
      **Example Usage:**
      
      ```
      <div id=${SecureFilter.forHtmlUnquotedAttribute(unsafeData)}></div>
      ```
      
      
      **Flow:**
      
      - Allow AlphaNumerics and some Special characters
      - Remove all other characters


    **Parameters:**
    - input - untrusted input to be filtered, if necessary

    **Returns:**
    - a properly filtered string for the given input


---

### forJSONValue(String)
- static forJSONValue(input: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : 
      
      Filters illegal characters from a given input for use in a JSON Object
      Value to prevent escaping into a trusted context.
      
      
      
      **Example Usage:**
      
      ```
      var json = {"trusted_data" : SecureFilter.forJSONValue(unsafeData)};
      return JSON.stringify(json);
      ```
      
      
      **Flow:**
      
      - Allow AlphaNumerics
      - Remove all other characters


    **Parameters:**
    - input - ed input to be filtered, if necessary

    **Returns:**
    - a properly filtered string for the given input


---

### forJavaScriptInAttribute(String)
- static forJavaScriptInAttribute(input: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : 
      
      Filters illegal characters from a given input for use in JavaScript
      inside an HTML attribute. This method is preferred if you understand
      exactly how the output of the will be used in the page
      
      
      
      **Example Usage:**
      
      ```
      <button onclick="alert('${SecureFilter.forJavaScriptInAttribute(unsafeData)}');">
      ```
      
      
      **Flow:**
      
      - Allow AlphaNumerics and some Special characters
      - Remove all other characters


    **Parameters:**
    - input - untrusted input to be filtered, if necessary

    **Returns:**
    - a properly filtered string for the given input


---

### forJavaScriptInBlock(String)
- static forJavaScriptInBlock(input: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : 
      
      Filters illegal characters from a given input for use in JavaScript
      inside an HTML block. This method is preferred if you understand
      exactly how the output of the will be used in the page
      
      
      
      **Example Usage:**
      
      ```
      <script type="text/javascript">
          var data = "${SecureFilter.forJavaScriptInBlock(unsafeData)}";
      </script>
      ```
      
      
      **Flow:**
      
      - Allow AlphaNumerics and some Special characters
      - Remove all other characters


    **Parameters:**
    - input - untrusted input to be filtered, if necessary

    **Returns:**
    - a properly filtered string for the given input


---

### forJavaScriptInHTML(String)
- static forJavaScriptInHTML(input: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : 
      
      Filters illegal characters from a given input for use in JavaScript
      inside an HTML context. This method takes the UNION of allowed
      characters among the other contexts, so may be more imprecise that the
      more specific contexts. Generally, this method is preferred unless you
      specifically understand the context in which untrusted data will be
      output.
      
      
      
      **Example Usage:**
      
      ```
      <script type="text/javascript">
          var data = "${SecureFilter.forJavaScriptInHTML(unsafeData)}";
      </script>
      
      <button onclick="alert('${SecureFilter.forJavaScriptInHTML(unsafeData)}');">
      ```
      
      
      **Flow:**
      
      - Allow AlphaNumerics and some Special characters
      - Remove all other characters


    **Parameters:**
    - input - untrusted input to be filtered, if necessary

    **Returns:**
    - a properly filtered string for the given input


---

### forJavaScriptInSource(String)
- static forJavaScriptInSource(input: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : 
      
      Filters illegal characters from a given input for use in JavaScript
      inside a JavaScript source file. This method is preferred if you
      understand exactly how the output of the will be used in the page
      
      
      
      **Example Usage:**
      
      ```
      <...inside foobar.js...>
      var data = "${SecureFilter.forJavaScriptInSource(unsafeData)}";
      ```
      
      
      **Flow:**
      
      - Allow AlphaNumerics and some Special characters
      - Remove all other characters


    **Parameters:**
    - input - untrusted input to be filtered, if necessary

    **Returns:**
    - a properly filtered string for the given input


---

### forUriComponent(String)
- static forUriComponent(input: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : 
      
      Filters illegal characters from a given input for use as a component
      of a URI. This is equivalent to javascript's filterURIComponent and
      does a realistic job of encoding.
      
      
      
      **Example Usage:**
      
      ```
      <a href="http://host.com?value=${SecureFilter.forUriComponent(unsafeData)}"/>
      ```
      
      
      **Allows:**
      
      ```
      A-Z, a-z, 0-9, -, _, ., ~, !, *, ', (, )
      ```
      
      
      **Flow:**
      
      - Allow AlphaNumerics and some Special characters
      - Remove all other characters


    **Parameters:**
    - input - untrusted input to be filtered, if necessary

    **Returns:**
    - a properly filtered string for the given input


---

### forUriComponentStrict(String)
- static forUriComponentStrict(input: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : 
      
      Filters illegal characters from a given input for use as a component
      of a URI. This is a strict filter and fully complies with RFC3986.
      
      
      
      **Example Usage:**
      
      ```
      <a href="http://host.com?value=${SecureFilter.forUriComponentStrict(unsafeData)}"/>
      ```
      
      
      **Allows:**
      
      ```
      A-Z, a-z, 0-9, -, _, ., ~
      ```
      
      
      **Flow:**
      
      - Allow AlphaNumerics and some Special characters
      - Remove all other characters


    **Parameters:**
    - input - untrusted input to be filtered, if necessary

    **Returns:**
    - a properly filtered string for the given input


---

### forXmlCommentContent(String)
- static forXmlCommentContent(input: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : 
      
      Filters illegal characters from a given input for use in an XML
      comments. This method is preferred if you understand the context in
      which untrusted data will be output.
      
      
      
      **Note: It is recommended that you use a real parser, as this method
       can be misused, but is left here if a parser is unavailable to you**
      
      
      **Example Usage:**
      
      ```
      <!-- ${SecureFilter.forXmlCommentContent(unsafeData)} -->
      ```
      
      
      **Flow:**
      
      - Allow AlphaNumerics and some Special characters
      - Remove all other characters


    **Parameters:**
    - input - untrusted input to be filtered, if necessary

    **Returns:**
    - a properly filtered string for the given input


---

### forXmlContent(String)
- static forXmlContent(input: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : 
      
      Filters illegal characters from a given input for use in a general XML
      context. E.g. text content and text attributes. This method takes the
      UNION of allowed characters between the other contexts, so may be more
      imprecise that the more specific contexts. Generally, this method is
      preferred unless you specifically understand the context in which
      untrusted data will be output.
      
      
      
      **Note: It is recommended that you use a real parser, as this method
       can be misused, but is left here if a parser is unavailable to you**
      
      
      **Example Usage:**
      
      ```
      <foo>${SecureFilter.forXmlContent(unsafeData)}</foo>
      
      <bar attr="${SecureFilter.forXmlContent(unsafeData)}"></bar>
      ```
      
      
      **Flow:**
      
      - Allow AlphaNumerics and some Special characters
      - Remove all other characters


    **Parameters:**
    - input - untrusted input to be filtered, if necessary

    **Returns:**
    - a properly filtered string for the given input


---

### forXmlInDoubleQuoteAttribute(String)
- static forXmlInDoubleQuoteAttribute(input: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : 
      
      Filters illegal characters from a given input for use in an XML
      attribute guarded by a double quote. This method is preferred if you
      understand the context in which untrusted data will be output.
      
      
      
      **Note: It is recommended that you use a real parser, as this method
       can be misused, but is left here if a parser is unavailable to you**
      
      
      **Example Usage:**
      
      ```
      <bar attr="${SecureFilter.forXmlInDoubleQuoteAttribute(unsafeData)}"></bar>
      ```
      
      
      **Flow:**
      
      - Allow AlphaNumerics and some Special characters
      - Remove all other characters


    **Parameters:**
    - input - untrusted input to be filtered, if necessary

    **Returns:**
    - a properly filtered string for the given input


---

### forXmlInSingleQuoteAttribute(String)
- static forXmlInSingleQuoteAttribute(input: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : 
      
      Filters illegal characters from a given input for use in an XML
      attribute guarded by a single quote. This method is preferred if you
      understand the context in which untrusted data will be output.
      
      
      
      **Note: It is recommended that you use a real parser, as this method
       can be misused, but is left here if a parser is unavailable to you**
      
      
      **Example Usage:**
      
      ```
      <bar attr='${SecureFilter.forXmlInSingleQuoteAttribute(unsafeData)}'></bar>
      ```
      
      
      **Flow:**
      
      - Allow AlphaNumerics and some Special characters
      - Remove all other characters


    **Parameters:**
    - input - untrusted input to be filtered, if necessary

    **Returns:**
    - a properly filtered string for the given input


---



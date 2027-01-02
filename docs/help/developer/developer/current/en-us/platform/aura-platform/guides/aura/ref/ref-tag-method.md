---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f10488f5932da82ad1da4ef44a22a4c8c6f2e103fedfd47fd0eafefc68ca8ee3
title: aura:method
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/aura-platform/guides/aura/ref/ref-tag-method.md
canonical_url: https://developer.salesforce.com/docs/platform/aura-platform/guide/ref-tag-method.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 34b782313b90c9535884fa8108efd22dd83eb5a18fdec82e7932cda16ecc49b9
products:
  - Salesforce Platform
---

# aura:method

Use `<aura:method>` to define a method as part of a component's API. This enables you to directly call a method in a component’s client-side controller instead of firing and handling a component event. Using `<aura:method>` simplifies the code needed for a parent component to call a method on a child component that it contains.

The `<aura:method>` tag has these system attributes.

|**Attribute**|**Type**|**Description**|
|-------------|--------|---------------|
|`name`|`String`|The method name. Use the method name to call the method in JavaScript code.|
|`action`|`Expression`|The client-side controller action to execute. `sampleAction` is an action in the client-side controller. If you don’t specify an `action` value, the controller action defaults to the value of the method `name`.|
|`access`|`String`|The access control for the method. Valid values are **public** (any component in the same namespace can call the method; this is the default access level) or **global** (any component in any namespace can call the method).|
|`description`|`String`|The method description.|

Example `name`:

```javascript
cmp.sampleMethod(param1);
```

Example `action`:

```javascript
action="{!c.sampleAction}"
```

## Declaring Parameters

An `<aura:method>` can optionally include parameters. Use an `<aura:attribute>` tag within an `<aura:method>` to declare a parameter for the method. For example:


```nolang
<aura:method name="sampleMethod" action="{!c.doAction}" 
  description="Sample method with parameters"> 
    <aura:attribute name="param1" type="String" default="parameter 1"/> 
    <aura:attribute name="param2" type="Object" /> 
</aura:method>
```

For more information, see the **Returning a Value** section below.

**note:** You don’t need an `access` system attribute in the `<aura:attribute>` tag for a parameter.

## Creating a Handler Action

This handler action shows how to access the arguments passed to the method.


```javascript
({
    doAction : function(cmp, event) {
        var params = event.getParam('arguments');
        if (params) {
            var param1 = params.param1;
            // add your code here
        }
    }
})
```

Retrieve the arguments using `event.getParam('arguments')`. It returns an object if there are arguments or an empty array if there are no arguments.

## Returning a Value

`aura:method` executes synchronously.

-   A synchronous method finishes executing before it returns. Use the `return` statement to return a value from synchronous JavaScript code. See [Return Result for Synchronous Code](https://developer.salesforce.com/docs/platform/aura-platform/js/js-cmp-methods-sync.md).
-   An asynchronous method may continue to execute after it returns. Use a callback to return a value from asynchronous JavaScript code. See [Return Result for Asynchronous Code](https://developer.salesforce.com/docs/platform/aura-platform/js/js-cmp-methods-async.md).

**See Also**  


-   [Calling Component Methods](https://developer.salesforce.com/docs/platform/aura-platform/js/js-cmp-methods.md)
-   [Component Events](https://developer.salesforce.com/docs/platform/aura-platform/events/events-component.md)


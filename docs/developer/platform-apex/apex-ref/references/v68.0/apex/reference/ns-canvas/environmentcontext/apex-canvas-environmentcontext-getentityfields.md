---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d7afd3f3471f66df6bf15e76f8a6da93c39ac028c16755dc7658757677cd1ad2
title: getEntityFields()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-canvas/environmentcontext/apex-canvas-environmentcontext-getentityfields.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-canvas-environmentcontext-getentityfields.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d2f16098314da210de18b7412362e73c172a0d5e9b8eefcf29a3940f4d0f6f64
products:
  - Salesforce Platform
---

# getEntityFields()

Retrieves the list of object fields that are returned in the signed request Record object when the component appears on a Visualforce page that’s placed on an object.

## Signature

`public List<String> getEntityFields()`



## Return Value

Type: LIST\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md)>

## Usage

When you use the `<apex:canvasApp>` component to display a canvas app on a Visualforce page, and that page is associated with an object (placed on the page layout, for example), you can specify fields to be returned from the related object. See the *[Canvas Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.platform_connect.meta/platform_connect/)* for more information on the Record object.

Use getEntityFields() to retrieve the list of object fields that are returned in the signed request Record object. By default the list of fields includes ID. The list of fields can be configured by using the [Canvas.EnvironmentContext.`addEntityField(fieldName)`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-canvas-environmentcontext-addentityfield.md) or [Canvas.EnvironmentContext.`addEntityFields(fieldNames)`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-canvas-environmentcontext-addentityfields.md) methods.

## Example

This example gets the current list of object fields and retrieves each item in the list, printing each field name to the debug log.


```apex
Canvas.EnvironmentContext env = renderContext.getEnvironmentContext();

List<String> entityFields = env.getEntityFields();
for (String fieldVal : entityFields) {
    System.debug('Environment Context entityField: ' + fieldVal);
}
```

If the canvas app that’s using this lifecycle code was run from the detail page of an Account, the debug log output might look like:


```nolang
Environment Context entityField: Id
```


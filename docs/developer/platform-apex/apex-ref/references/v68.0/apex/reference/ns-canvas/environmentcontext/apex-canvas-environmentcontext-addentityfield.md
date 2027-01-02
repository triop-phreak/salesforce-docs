---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f6632a4842faa8fccf10464f3c45cb36e32789d25a6e2746b9fa0b0932e90b7a
title: addEntityField(fieldName)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-canvas/environmentcontext/apex-canvas-environmentcontext-addentityfield.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-canvas-environmentcontext-addentityfield.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f46813ee1931bfd05737c9cd5cabb8fde6493011d02a9551bdd16e75005c71a0
products:
  - Salesforce Platform
---

# addEntityField(fieldName)

Adds a field to the list of object fields that are returned in the signed request Record object when the component appears on a Visualforce page that’s placed on an object.

## Signature

`public void addEntityField(String fieldName)`



## Parameters

-   **_fieldName_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md)

    The object field name that you need to add to the list of returned fields., Using ‘\*’ adds all fields that the user has permission to view.


## Return Value

Type: Void

## Usage

When you use the `<apex:canvasApp>` component to display a canvas app on a Visualforce page, and that page is associated with an object (placed on the page layout, for example), you can specify fields to be returned from the related object. See the [Canvas Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.platform_connect.meta/platform_connect/) for more information on the Record object.

Use `addEntityField()` to add a field to the list of object fields that are returned in the signed request Record object. By default the list of fields includes ID. You can add fields by name or add all fields that the user has permission to view by calling `addEntityField('*')`.

You can inspect the configured list of fields by using [Canvas.EnvironmentContext.`getEntityFields()`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-canvas-environmentcontext-getentityfields.md).

## Example

This example adds the Name and BillingAddress fields to the list of object fields. This example assumes the canvas app will appear in a Visualforce page that's associated with the Account page layout.


```apex
Canvas.EnvironmentContext env = renderContext.getEnvironmentContext();

// Add Name and BillingAddress to fields (assumes we'll run from the Account detail page)
env.addEntityField('Name');
env.addEntityField('BillingAddress');
```


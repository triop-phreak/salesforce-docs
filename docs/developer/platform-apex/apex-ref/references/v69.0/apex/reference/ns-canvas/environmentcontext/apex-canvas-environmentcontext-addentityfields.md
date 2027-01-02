---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 41206995ccbaa2ae05bb86bd9e4f3f15ee1cedf5f19f02c547d73f667fc0af32
title: addEntityFields(fieldNames)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-canvas/environmentcontext/apex-canvas-environmentcontext-addentityfields.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-canvas-environmentcontext-addentityfields.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: afad4933068bd3d98d8cced0dacb07b424717ae4f9981d93c3be4890c1ef2568
products:
  - Salesforce Platform
---

# addEntityFields(fieldNames)

Adds a set of fields to the list of object fields that are returned in the signed request Record object when the component appears on a Visualforce page that’s placed on an object.

## Signature

`public void addEntityFields(Set<String> fieldNames)`



## Parameters

-   **_fieldNames_**:

    Type: [SET](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/set/apex-methods-system-set.md)\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md)\>

    The set of object field names that you need to add to the list of returned fields. If an item in the set is ‘\*’, all fields that the user has permission to view are added.


## Return Value

Type: Void

## Usage

When you use the `<apex:canvasApp>` component to display a canvas app on a Visualforce page, and that page is associated with an object (placed on the page layout, for example), you can specify fields to be returned from the related object. See the *[Canvas Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.platform_connect.meta/platform_connect/)* for more information on the Record object.

Use `addEntityFields()` to add a set of one or more fields to the list of object fields that are returned in the signed request Record object. By default the list of fields includes ID. You can add fields by name or add all fields that the user has permission to view by adding a set that includes ‘\*’ as one of the strings.

You can inspect the configured list of fields by using [Canvas.EnvironmentContext.`getEntityFields()`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-canvas-environmentcontext-getentityfields.md).

## Example

This example adds the Name, BillingAddress, and YearStarted fields to the list of object fields. This example assumes that the canvas app will appear in a Visualforce page that’s associated with the Account page layout.


```apex
Canvas.EnvironmentContext env = renderContext.getEnvironmentContext();

// Add Name, BillingAddress and YearStarted to fields (assumes we'll run from the Account detail page)
Set<String> fields = new Set<String>{'Name','BillingAddress','YearStarted'};
env.addEntityFields(fields);
```


---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 94408beddef14f24e31bce59cb32a5fdf6137e83e861f16eec15384119c2e82e
title: getPicklistValues
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/wire-adapters/reference-wire-adapters-picklist-values.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-wire-adapters-picklist-values.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9153e663345b92fcdca17c5990f068cbc1bf8c2b6f3cb12dda5e06001e0d5bb5
products:
  - Salesforce Platform
---
# `getPicklistValues`

Use this wire adapter to get the picklist values for a specified field.

## Syntax

```javascript
import { LightningElement, wire } from "lwc";
import { getPicklistValues } from "lightning/uiObjectInfoApi";
import INDUSTRY_FIELD from "@salesforce/schema/Account.Industry";

export default class Example extends LightningElement {
  @wire(getPicklistValues, { recordTypeId: "012000000000000AAA", fieldApiName: INDUSTRY_FIELD })
  propertyOrFunction;
}
```

## User Interface API Resource

```html
GET /ui-api/object-info/{objectApiName}/picklist-values/{recordTypeId}/{fieldApiName}
```

`getPicklistValues` uses this [User Interface API resource](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_resources_picklist_values.htm).

## Parameters

| Parameter Name | Type   | Description                                                                                                                                                                                                                                                                 | Required?                                  |
| -------------- | ------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------ |
| `recordTypeId` | String | The ID of the record type. Use the Object Info `defaultRecordTypeId` property, which is returned from [`getObjectInfo`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-wire-adapters-object-info.md). If there isn’t a default record type, this value is the master record type, which is `012000000000000AAA`. | ![Yes](https://developer.salesforce.com/media/checkmark.png) |
| `fieldApiName` | String | The API name of the picklist field on a [supported object](https://developer.salesforce.com/docs/platform/lwc/reference-supported-objects.md).                                                                                                                                                                              | ![Yes](https://developer.salesforce.com/media/checkmark.png) |

Read the data that's returned by the wire adapter using a property or function.

`propertyOrFunction`—A private property or function that receives the stream of data from the wire service.

- If a property is decorated with `@wire`, the results are returned to the property’s `data` property or `error` property.
- If a function is decorated with `@wire`, the results are returned in an object with a `data` property and an `error` property.


**note:** Using `objectApiName` with this wire adapter isn't supported since this information is also already included with `fieldApiName`.

## Returns

- `data`—[Picklist Values](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_responses_picklist_values.htm)
- `error`—[FetchResponse](https://developer.salesforce.com/docs/platform/data/data-error.md)

## Usage

Picklist values are scoped to a record type. For dependent picklists, `getPicklistValues` returns data for controlling fields and how they map to the picklist. For more information, see [Build UI for Picklists](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_features_records_dependent_picklist.htm).

**note:** To retrieve all picklists of a record type, use [`getPicklistValuesByRecordType`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-wire-adapters-picklist-values-record.md) instead.

Both the `recordTypeId` and `fieldApiName` parameters are required. To provide the `recordTypeId` value, use the [`getObjectInfo`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-wire-adapters-object-info.md) wire adapter and set the `defaultRecordTypeId` property on a reactive variable. Then, pass the reactive variable to the `getPicklistValues` wire adapter.

This example returns the picklist values-Hot, Warm, and Cold-from the Rating field on Account.

```javascript
// wireGetRatingPicklist.js
import { LightningElement, wire } from "lwc";
import { getObjectInfo, getPicklistValues } from "lightning/uiObjectInfoApi";
import ACCOUNT_OBJECT from "@salesforce/schema/Account";
import RATING_FIELD from "@salesforce/schema/Account.Rating";

export default class WireGetRatingPicklist extends LightningElement {
  accountRecordTypeId;
  ratings;

  @wire(getObjectInfo, { objectApiName: ACCOUNT_OBJECT })
  results({ error, data }) {
    if (data) {
      this.accountRecordTypeId = data.defaultRecordTypeId;
      this.error = undefined;
    } else if (error) {
      this.error = error;
      this.accountRecordTypeId = undefined;
    }
  }

  @wire(getPicklistValues, { recordTypeId: "$accountRecordTypeId", fieldApiName: RATING_FIELD })
  picklistResults({ error, data }) {
    if (data) {
      this.ratings = data.values;
      this.error = undefined;
    } else if (error) {
      this.error = error;
      this.ratings = undefined;
    }
  }
}
```

`data.values` returns a list of picklist labels and values. See [Picklist Value](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_responses_picklist_value.htm).

```json
[
  { "attributes": null, "label": "Hot", "validFor": [], "value": "Hot" },
  { "attributes": null, "label": "Warm", "validFor": [], "value": "Warm" },
  { "attributes": null, "label": "Cold", "validFor": [], "value": "Cold" }
]
```

## Translate Picklist Labels

The `label` property returns the picklist label translated into the running user's language. Salesforce looks up the translation in [Translation Workbench](https://help.salesforce.com/s/articleView?id=sf.customize_wbench.htm&type=5). Admins must enable Translation Workbench and provide a translation for each picklist label. Otherwise, `label` falls back to the org's default language.

The `value` property always returns the untranslated API name. Use `value` to save the user's selection back to Salesforce, and use `label` only for display.

To detect the running user's language in your component, import it from the [`@salesforce/i18n/lang`](https://developer.salesforce.com/docs/platform/create/create-i18n.md) scoped module.

## Display Picklist Values

To display the picklist values on your component, iterate over the list using the `for:each` directive.


```html
<!-- wireGetRatingPicklist.html -->
<template>
    <lightning-card title="WireGetRatingPicklist" icon-name="custom:custom67">
        <ul class="slds-var-m-around_medium">
            <template for:each={ratings} for:item="rating" for:index="index">
                <li key={rating.index}>
                    {rating.label}
                </li>
            </template>
        </ul>
    </lightning-card>
</template>

```

**tip:** The `wireGetPicklistValues` component in the [`lwc-recipes`](https://github.com/trailheadapps/lwc-recipes) GitHub repo gets the picklist values for an Account field.

**See Also**

- [Understand the Wire Service](https://developer.salesforce.com/docs/platform/data/data-wire-service-about.md)
- [Handle Errors in Lightning Data Service](https://developer.salesforce.com/docs/platform/data/data-error.md)
- [Salesforce Objects Supported by lightning/ui\*Api Modules](https://developer.salesforce.com/docs/platform/lwc/reference-supported-objects.md)
- [Access Internationalization Properties](https://developer.salesforce.com/docs/platform/create/create-i18n.md)

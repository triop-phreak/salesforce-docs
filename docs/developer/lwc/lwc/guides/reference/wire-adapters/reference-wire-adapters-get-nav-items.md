---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 79cef166a8a72c946998afea2f62894fbeac9c46dfbf1af3ced9441bbfa6bd02
title: getNavItems (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/wire-adapters/reference-wire-adapters-get-nav-items.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-wire-adapters-get-nav-items.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8f77dc8fed881736b72283c80f161235b4bc69daf3f73d4fbda663ffebbe0bc7
products:
  - Salesforce Platform
---
# `getNavItems` (Beta)

Use this wire adapter to retrieve the items in the navigation menu.

## Syntax

```javascript
import { LightningElement, wire } from 'lwc';
import { getNavItems } from 'lightning/uiAppsApi';
import FORM_FACTOR from '@salesforce/client/formFactor';

export default class Example extends LightningElement {
  @api tabs = ['standard-Account', 'standard-CollaborationGroup'];
  @wire(getNavItems, {
    formFactor: FORM_FACTOR,
    navItemNames: '$tabs',
    pageSize: 30,
  })
  propertyOrFunction;
```

## User Interface API Resource

```html
GET /ui-api/nav-items/
```

`getNavItems` uses this [User Interface API resource](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_resources_all_nav_items.htm).

## Parameters

| Parameter Name | Type     | Description                                                                                                                                                                                                                                                                                                                                        | Required? |
| -------------- | -------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------- |
| `formFactor`   | String   | The response includes navigation items that support this form factor. <ul><li>`Large`—(Default) Desktop display size.</li><li>`Medium`—Tablet display size.</li><li>`Small`—Phone display size.</li></ul> To get a value to pass as the `formFactor`, use the [`@salesforce/client/formFactor`](https://developer.salesforce.com/docs/platform/create/create-client-form-factor.md) module. |           |
| `navItemNames` | String[] | A comma-delimited list of [TabDefinition](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_tabdefinition.htm) `name` values to include in the response. If `navItemNames` isn’t specified, the response includes all the navigation items for the specified `formFactor`.               |           |
| `page`         | Integer  | The page offset from which to begin returning nav items. The default value is 0, which returns nav items from the first page. For example, for `page=2` and `pageSize=10`, the first item returned is the 21st item in the list.                                                                                                                   |           |
| `pageSize`     | Integer  | The maximum number of nav items to return on a page. The default value is 25.                                                                                                                                                                                                                                                                      |           |

Read the data that's returned by the wire adapter using a property or function.

`propertyOrFunction`—A private property or function that receives the stream of data from the wire service.

- If a property is decorated with `@wire`, the results are returned to the property’s `data` property or `error` property.
- If a function is decorated with `@wire`, the results are returned in an object with a `data` property and an `error` property.


## Returns

- `data`—[Nav Items](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_responses_nav_items.htm)
- `error`—[FetchResponse](https://developer.salesforce.com/docs/platform/data/data-error.md)

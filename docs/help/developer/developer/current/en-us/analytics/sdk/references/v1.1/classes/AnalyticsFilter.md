---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 86d4ac66d5f4d50357220e4836f20fc95302d9d34412657fcc0b7be554a880e7
title: "Class: AnalyticsFilter"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/references/v1.1/classes/AnalyticsFilter.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v11/AnalyticsFilter.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6bde194804c876326e7ea930933d0fc4565e23e4ed125edb245dc53863d7d6b5
products:
  - Tableau Next
---
# Class: AnalyticsFilter

A web component representing filters for dashboards, visualizations, and metrics.

| Methods | Accessors                                                                                                                                   | Properties |
| ------- | ------------------------------------------------------------------------------------------------------------------------------------------- | ---------- |
|         | <ul><li>[`dataSource`](#datasource)</li><li>[`fieldName`](#fieldname)</li><li>[`operator`](#operator)</li><li>[`values`](#values)</li></ul> |            |

## Extends

- `HTMLElement`

## Constructors

### new AnalyticsFilter()

> **new AnalyticsFilter**(): [`AnalyticsFilter`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v11/AnalyticsFilter.md)

#### Returns

[`AnalyticsFilter`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v11/AnalyticsFilter.md)

#### Overrides

`HTMLElement.constructor`

## Accessors

### dataSource

> `get` **dataSource**(): `string`

Returns the data source of the data to filter.

> `set` **dataSource**(`val`): `void`

#### Parameters

• **val**: `string`

#### Returns

`string`

The data source name.

---

### fieldName

> `get` **fieldName**(): `string`

Returns the name of the field to filter.

> `set` **fieldName**(`val`): `void`

#### Parameters

• **val**: `string`

#### Returns

`string`

The field name.

---

### operator

> `get` **operator**(): `undefined` \| [`FilterOperator`](https://developer.salesforce.com/docs/analytics/sdk/references/enumerations/FilterOperator.md)

Returns the filter operator value.

> `set` **operator**(`val`): `void`

#### Parameters

• **val**: [`FilterOperator`](https://developer.salesforce.com/docs/analytics/sdk/references/enumerations/FilterOperator.md)

#### Returns

`undefined` \| [`FilterOperator`](https://developer.salesforce.com/docs/analytics/sdk/references/enumerations/FilterOperator.md)

The filter operator value, or undefined if no operator is specified.

---

### values

> `get` **values**(): `undefined` \| [`FilterValues`](https://developer.salesforce.com/docs/analytics/sdk/references/type-aliases/FilterValues.md)

Returns the list of applied filter values.

> `set` **values**(`val`): `void`

#### Parameters

• **val**: [`FilterValues`](https://developer.salesforce.com/docs/analytics/sdk/references/type-aliases/FilterValues.md)

#### Returns

`undefined` \| [`FilterValues`](https://developer.salesforce.com/docs/analytics/sdk/references/type-aliases/FilterValues.md)

The list of filter values, or undefined if no values are specified.

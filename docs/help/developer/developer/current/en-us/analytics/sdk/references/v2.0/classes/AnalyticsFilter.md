---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e4917ec38db5b7861665f0997d34957de5a496c89e1f5ec173391062a417c9df
title: "Class: AnalyticsFilter"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/references/v2.0/classes/AnalyticsFilter.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v2/AnalyticsFilter.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: afcc6290f8ba8817265abb7c6aba9e62f16930c2b1bec2ba6969cc0a4b9ad7a3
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

> **new AnalyticsFilter**(): [`AnalyticsFilter`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v2/AnalyticsFilter.md)

#### Returns

[`AnalyticsFilter`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v2/AnalyticsFilter.md)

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

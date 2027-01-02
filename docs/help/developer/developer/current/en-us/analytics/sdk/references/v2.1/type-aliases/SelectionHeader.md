---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7b1efc82fc45bdaed3e82cb0486587efbe1bc33d0db09aab8baffc62f84189ef
title: "Type Alias: SelectionHeader"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/references/v2.1/type-aliases/SelectionHeader.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v21/SelectionHeader.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ae8075ea1b2386da0c48b828956f339f8edde15d928b02b6a0dca928e502077c
products:
  - Tableau Next
---
# Type Alias: SelectionHeader

> **SelectionHeader**: `object`

Represents a header in a selection.

## Type declaration

### fieldKey

> `readonly` **fieldKey**: [`FieldKey`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v21/FieldKey.md)

Readonly. The field key for the selection header.

### partitionFieldKeys

> `readonly` **partitionFieldKeys**: [`FieldKey`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v21/FieldKey.md)[]

Readonly. A list of partition field keys for the selection header.

### partitionValues

> `readonly` **partitionValues**: [`DataValue`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v21/DataValue.md)[]

Readonly. A list of partition values for the selection header.

### value

> `readonly` **value**: [`DataValue`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v21/DataValue.md)

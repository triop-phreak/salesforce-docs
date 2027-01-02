---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fbd4c9a547894a14294c93d35d4fe8572159a1c876a1c40b0ad542439885d84d
title: "Type Alias: SelectionHeader"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/references/v1/type-aliases/SelectionHeader.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v1/SelectionHeader.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6735532eb69a3795ca6e40557bb1625d4bef85ed859cb41714f0fa70ac6a7317
products:
  - Tableau Next
---
# Type Alias: SelectionHeader

> **SelectionHeader**: `object`

Represents a header in a selection.

## Type declaration

### fieldKey

> `readonly` **fieldKey**: [`FieldKey`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v1/FieldKey.md)

Readonly. The field key for the selection header.

### partitionFieldKeys

> `readonly` **partitionFieldKeys**: [`FieldKey`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v1/FieldKey.md)[]

Readonly. A list of partition field keys for the selection header.

### partitionValues

> `readonly` **partitionValues**: [`DataValue`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v1/DataValue.md)[]

Readonly. A list of partition values for the selection header.

### value

> `readonly` **value**: [`DataValue`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v1/DataValue.md)

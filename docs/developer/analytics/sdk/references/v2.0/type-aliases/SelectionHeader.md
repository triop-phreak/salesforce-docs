---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a360f368207de86a4f9610b931aa3db4d3fe17365256bbf7e24264cac8ed267e
title: "Type Alias: SelectionHeader"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/references/v2.0/type-aliases/SelectionHeader.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v2/SelectionHeader.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fc1087af07c7a986a9545bc1f2cc18830035437c9924ea573de9cdf7c2f1924c
products:
  - Tableau Next
---
# Type Alias: SelectionHeader

> **SelectionHeader**: `object`

Represents a header in a selection.

## Type declaration

### fieldKey

> `readonly` **fieldKey**: [`FieldKey`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v2/FieldKey.md)

Readonly. The field key for the selection header.

### partitionFieldKeys

> `readonly` **partitionFieldKeys**: [`FieldKey`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v2/FieldKey.md)[]

Readonly. A list of partition field keys for the selection header.

### partitionValues

> `readonly` **partitionValues**: [`DataValue`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v2/DataValue.md)[]

Readonly. A list of partition values for the selection header.

### value

> `readonly` **value**: [`DataValue`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v2/DataValue.md)

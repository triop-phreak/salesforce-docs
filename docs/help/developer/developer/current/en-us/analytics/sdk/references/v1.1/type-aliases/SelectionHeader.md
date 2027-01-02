---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b0c0bf646f2b756372cb2c2bf0e16c0c8cde035c5e93251bee664a4865bc6d3c
title: "Type Alias: SelectionHeader"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/references/v1.1/type-aliases/SelectionHeader.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v11/SelectionHeader.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d1136756506b175967902894432d5daee637eff777b2e40be70770f13518abc2
products:
  - Tableau Next
---
# Type Alias: SelectionHeader

> **SelectionHeader**: `object`

Represents a header in a selection.

## Type declaration

### fieldKey

> `readonly` **fieldKey**: [`FieldKey`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v11/FieldKey.md)

Readonly. The field key for the selection header.

### partitionFieldKeys

> `readonly` **partitionFieldKeys**: [`FieldKey`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v11/FieldKey.md)[]

Readonly. A list of partition field keys for the selection header.

### partitionValues

> `readonly` **partitionValues**: [`DataValue`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v11/DataValue.md)[]

Readonly. A list of partition values for the selection header.

### value

> `readonly` **value**: [`DataValue`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v11/DataValue.md)

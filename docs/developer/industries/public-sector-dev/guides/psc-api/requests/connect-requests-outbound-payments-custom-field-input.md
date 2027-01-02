---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b3a99848d1e62df6de1d1143f84357aa22ec08ee9d464024a326db4e1ea873a3
title: Outbound Payments Custom Field Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/requests/connect-requests-outbound-payments-custom-field-input.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-requests-outbound-payments-custom-field-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5f8dbb209f5eeeecf341cbf86ce0c68c12748eb455c54122d085609be4de515c
products:
  - Public Sector
---

# Outbound Payments Custom Field Input

Use this input to provide a custom field entry for an outbound payments entity.

## JSON Example


```nolang
<OutboundPaymentsCustomField>
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`fieldName`|String|The custom field API name. Required if `customFields` is provided.|Optional|68.0|
|`fieldValue`|Object|The custom field value.|Optional|68.0|


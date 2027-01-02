---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8f5da4ea69a19728f25995e6d09f624b728272451d86bb1d8f7700a32a6c0b41
title: Referral Form Setup Field Error
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-referral-form-setup-field-error.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-referral-form-setup-field-error.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 188e20ba83b22c600123fc6f884439fa68e49a95744d7a90b1e78793757f5177
products:
  - Financial Services
---

# Referral Form Setup Field Error

Output representation of a field- or parameter-level error returned when referral card layout validation fails.

## JSON Example


```nolang
{
  "field": "example",
  "message": "example"
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`field`|String|API name of the field or parameter that has an error.|Big, 68.0|68.0|
|`message`|String|Message that describes the error for this field or parameter.|Big, 68.0|68.0|

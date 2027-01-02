---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b34b44e1c58f0809ec9b24255e49bd8f9e61ef2413f47f00af2b9fd33441e142
title: Live Call Autofill Field
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/responses/connect-responses-live-call-autofill-field.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-responses-live-call-autofill-field.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 18abf1c80ff8d8c847ce69dc1428ec0ee1feec596ae2bdfc38952fac0f85c819
products:
  - Health
---

# Live Call Autofill Field

A form field filled from the call transcript.

## JSON example


```nolang
{
  "label": "phone",
  "value": "4155550123"
}

```

## Properties

|Property Name|Type|Description|
|-------------|----|-----------|
|`label`|String|The label of the field. This value matches a property key in the requested form schema.|
|`value`|String|The value extracted from the call transcript.|

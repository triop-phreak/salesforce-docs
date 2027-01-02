---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d3100bcc57e8547a510ab8654d1ba75f09c0586a493224e0d46b91dce2dd371b
title: Live Call Autofill
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/responses/connect-responses-live-call-autofill-output.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-responses-live-call-autofill-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2691060b44bac8cebb0b1a234208a5e5ec304f3e5e9c94bd57d710fd95445518
products:
  - Health
---

# Live Call Autofill

The values extracted from the call transcript, and the outcome of the request.

## JSON example


```nolang
{
  "outcome": "FILLED",
  "fields": [
    {
      "label": "phone",
      "value": "4155550123"
    }
  ]
}

```

## Properties

|Property Name|Type|Description|
|-------------|----|-----------|
|`fields`|[Live Call Autofill Field](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-responses-live-call-autofill-field.md)[]|The filled fields. This list is empty unless `outcome` is `FILLED`.|
|`outcome`|String|The outcome of the request. Values are `FILLED`, `NO_VALUES_FOUND`, `TRANSCRIPT_NOT_AVAILABLE`, and `TRANSCRIPT_EMPTY`.|

---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 504f592a673fd99a6e386626b0309c8b392b2509585564747e3bb855020025ba
title: Generic Object
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/service-process-studio/connect-requests-generic-object.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-generic-object.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 337551bace9b66b5cb5c84f8db3ea879666d6487d5da23d575a3adbd545d57f3
products:
  - Industry Solutions
---

# Generic Object

Input for generic object attributes.

## JSON Example



```nolang
{
  "value": [
    {
      "Participant": "003xx000004WhGKAA0",
      "Status": "Active",
      "age_of_participant": 30
    },
    {
      "Participant": "003xx000004WhGdAAK",
      "Status": "Active",
      "age_of_participant": 20
    }
  ]
}
```

## Properties

| Name    | Type   | Description                                                         | Required or Optional | Available Version |
| ------- | ------ | ------------------------------------------------------------------- | -------------------- | ----------------- |
| `value` | Object | Field name-value pairs or a list of grouped field name-value pairs. | Required             | 57.0              |

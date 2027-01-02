---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ffe69273926cc3e3231fe6ea54b0f97b8591415097453bf2d92ef5d343686d47
title: Query Persist Context
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/context-service/connect-requests-query-persist-context-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-query-persist-context-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 101596b521a495e04916151764b36695a0306aa0a4af423d55bc9eff8d0cbddf
products:
  - Industry Solutions
---

# Query Persist Context

Persist context data to the system by providing the relevant context ID. The context and corresponding records will be persisted for further processing.

## JSON Example



```nolang
{
  "contextPersistInput": {
    "contextId": "384fdcef-36e2-4bbb-82ed-2e7bc4e670c7",
    "targetMappingId": "11jxx0000004Q83AAE"
  }
}

```

## Properties

| Name                  | Type   | Description                                                    | Required or Optional | Available Version |
| --------------------- | ------ | -------------------------------------------------------------- | -------------------- | ----------------- |
| `contextPersistInput` | Object | Contains contextId and targetMappingId for persisting context. | Required             | 59.0              |

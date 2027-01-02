---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d834bdf345a28555c3efed4f1cbc01d68cd6541df69d9a57375534ec94f41ed7
title: Persist Context (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/context-service/connect-resources-persist-context.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-resources-persist-context.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 17354215706dc92c0ece8065397935d39db518691199e28d94572b127143127b
products:
  - Industry Solutions
---

# Persist Context (POST)

Persist a context by passing the context ID.

## Resource



```nolang
/connect/contexts/persist-records
```

## Example for POST



```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/contexts/persist-records
```

{yourInstance} is the domain name of your Salesforce instance.

## Available Version

59.0

## Requires Chatter

No

## HTTP Methods

POST

## Request Body for POST

### JSON example



```nolang
{
  "contextId": "384fdcef-36e2-4bbb-82ed-2e7bc4e670c7",
  "targetMappingId": "11jxx0000004Q83AAE"
}
```

### JSON Example



```nolang
{
  "contextPersistInput": {
    "contextId": "384fdcef-36e2-4bbb-82ed-2e7bc4e670c7",
    "targetMappingId": "11jxx0000004Q83AAE"
  }
}

```

### Properties

| Name                  | Type   | Description                                                    | Required or Optional | Available Version |
| --------------------- | ------ | -------------------------------------------------------------- | -------------------- | ----------------- |
| `contextPersistInput` | Object | Contains contextId and targetMappingId for persisting context. | Required             | 59.0              |

## Response Body for POST

[Persist Context Output](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-persist-context-output.md)

**note:** When updating reference fields within a context and attempting to persist the context, changes to the reference field itself may not be persisted. This is because reference fields point to related entities, and the persist operation primarily focuses on the attributes of the main entity within the context.

For example, if you have an Order context with a reference field to an Account, updating the Account reference within the Order context and then calling the persist API may not save the updated Account reference. Other attributes of the Order might be persisted, but the relationship to the Account might not be.

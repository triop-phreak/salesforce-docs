---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b1c5bbceefb854831a338fbabcde2612471e6a4348da5352a09657fbe1cb1cda
title: Contact Event
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/contact-event.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/contact-event.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e13e9174a2023fc939bd7cd83fe64b5d22e79ace9745d9bf37e8e82a6b30137d
products:
  - Marketing Cloud Engagement
---
# Contact Event

The event is used as the default entry event to provide a boolean check against a contact's attributes, that determines if a contact should be injected into a journey. This is the same check used in the decision split activity.

## Journey Specification Format

The activity must be formatted as specified below. The following JSON object will be included in the `triggers` array of a journey, as defined in the Journey Specification.

## Helpful Hints

The `schemaVersionId` comes from the GET /schema resource.

## Sample Request

```js
{
    "arguments": {},
    "configurationArguments": {
        "criteria": "<filterXML>",
        "schemaVersionId": 125
    },
    "description": "The description for the entry event",
    "key": "<user-defined-key-for-this-entry-event-OR-app-extension-key>",
    "metaData": {
        "configurationDescription": "",
        "eventDefinitionId": "<GUID>",
        "eventDefinitionKey": "<event-key-from-entry-event-admin>"
    },
    "name": "The name of this entry event",
    "outcomes": [],
    "type": "Event"
}
```

## Sample Response

```js
{
    "arguments": {},
    "configurationArguments": {
        "criteria": "<filterXML>",
        "schemaVersionId": 125
    },s
    "description": "The description for the entry event",
    "id": "<unique-GUID-provided-by-SFMC>",
    "key": "<user-defined-key-for-this-entry-event>",
    "metaData": {
        "configurationDescription": "",
        "eventDefinitionId": "<GUID>",
        "eventDefinitionKey": "<event-key-from-entry-event-admin>"
    },
    "eventDefinitionId": "<GUID>",
    "eventDefinitionKey": "<event-key-from-entry-event-admin>",
    "name": "The name of this entry event",
    "outcomes": [],
    "type": "Event"
}
```

## Related Items

- [Journey Specification](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/getting-started-spec.md)
- [GET /schema Resource](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/schemasCollection.md)

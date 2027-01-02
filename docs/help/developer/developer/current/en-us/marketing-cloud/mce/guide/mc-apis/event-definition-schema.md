---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 55f9fde23698893d219bac4839e1160c66e790e763f447c8d6a046f27e4fa80d
title: Event Definition Schema
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/event-definition-schema.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/event-definition-schema.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 77b669d4797aae82076239fe339f111a476e9637494b52cd58347b73bed6ad27
products:
  - Marketing Cloud Engagement
---
# Event Definition Schema

When creating an event definition, the API uses the information contained in the `schema` object to create a data extension associated with the event definition. The schema defines the name, nullability, and default values of the fields to be included in the data extension.

## Example JSON Schema Definition

```json
{
  "schema": {
    "sendableCustomObjectField": "contactKey",
    "SendableSubscriberField": "contactKey",
    "fields": [
      {
        "name": "firstName",
        "dataType": "text",
        "maxLength": "100",
        "isNullable": false,
        "defaultValue": ""
      },
      {
        "name": "contactKey",
        "dataType": "text",
        "maxLength": "100",
        "isNullable": false,
        "defaultValue": ""
      }
    ]
  }
}
```

## Schema Fields

The event definition schema must specify a subscriber key field. This can be a subscriber key or email address, depending on the account type. The field specified will be used as the contact key when invoking journeys.

| Field                     | Description                                                                                                                                                                                                                                         |
| ------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SendableCustomObjectField | This field maps to the subscriber key (or subscriber id/email address). This field should hold, in most cases, the contact key. Journey Builder uses this field to populate the contact key when invoking journeys. Journeys require a contact key. |
| SendableSubscriberField   | Valid options are SubscriberKey, SubscriberId or EmailAddress. Most API implementations use the SubscriberKey value.                                                                                                                                |

## See Also

- _Salesforce Help_: [Data Extension Data Types](https://help.salesforce.com/articleView?id=mktg.mc_es_data_extension_data_types.htm)

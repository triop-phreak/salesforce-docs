---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 302c6d7e0a44b78d6bebcd9cb14bc73a4348ea71f18b03d12edf94b7028313eb
title: Conversions That Generate a Change Event
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/change-data-capture/guides/change-data-capture/cdc-field-conversion-single-event.md
canonical_url: https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-field-conversion-single-event.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fab0753ccd1998b6a4cac2c9c5808a4698e238f7815ba3cbf40cf1eb7b0d380a
products:
  - Salesforce Platform
---

# Conversions That Generate a Change Event

When converting a custom field type to another type that isn’t compatible, field data is lost and is set to null in records corresponding to the object. One change event is generated for all the affected records, and the event message contains no record fields.

Examples of incompatible field changes are:

-   Changing a Date or Date/Time field to any other field type, and vice versa
-   Changing a Checkbox field to any other field type
-   Changing a Picklist (Multi-Select) field to any other field type

Because a field type conversion can affect many records, the `recordIds` header field value in the event message contains a wildcard value instead of a record ID array. The value starts with the three-character object ID prefix, followed by the wildcard character `*`. For example, if you make an incompatible field type change for an Account custom field, the `recordIds` field looks similar to the following.

```nolang
"ChangeEventHeader": {
        "entityName": "Account",
        "recordIds": [
          "001*"
        ],
        ...
}

```

**See Also**  


-   [ChangeEventHeader Fields](https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-event-fields-header.md)


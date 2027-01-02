---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2c909d47f3d52ae6370e0529d7f7c344832c67df778852782e0fef99e9b9d45b
title: Has Event Context
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/clients/hasEventContext/clients-has-event-context.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/clients-has-event-context.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6fab9d4e2ac3f766f9ba527d8ea1aed6fd7f659e42f328b29e44c465f4ec0c9d
products:
  - Salesforce Platform
---
# Has Event Context

**`clients:hasEventContext`**

Provides context for event information. Use this interface to interact with the mail clients.


**Develop**


To provide a component with an event's date or location, implement the `clients:hasEventContext` interface. This interface is used with `clients:availableForMailAppAppPage` to make a component available in Lightning for Outlook or Lightning for Gmail. For example, to provide an event's date:

```javascript
dates: {
        "start": value (String),
        "end": value (String),
}
```

To ensure that custom components appear correctly in Lightning for Outlook or Lightning for Gmail, enable them to adjust to variable widths.

For more information, see the [Lightning Aura Components Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/components_config_for_app_builder_email_app_pane.htm).



**Specifications**

## Attributes

| Name       | Description                                                                      | Type   | Default | Required |
| ---------- | -------------------------------------------------------------------------------- | ------ | ------- | -------- |
| `dates`    | Read-only. An object representing the item context pertinent to the appointment. | object |         |          |
| `location` | Read-only. The location of the current event.                                    | string |         |          |



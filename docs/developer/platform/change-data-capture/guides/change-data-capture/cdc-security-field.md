---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0c54ccd987476f3cf52b583a4524387401b974b4c2fc0c8b61763999d97e8a64
title: Field-Level Security
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/change-data-capture/guides/change-data-capture/cdc-security-field.md
canonical_url: https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-security-field.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 578287a61710551e5b2013d8a3bae539705d1e801b7af392047cb10cd7face0b
products:
  - Salesforce Platform
---

# Field-Level Security

Change Data Capture respects your org’s field-level security settings. Delivered events contain only the fields that a subscribed user is allowed to view. Before delivering a change event for an object, the subscribed user’s field permissions are checked. If a subscribed user has no access to a field, the field isn’t included in the change event message that the subscriber receives.

When describing a change event of a Salesforce object, the describe call checks the user’s field-level security settings for that object. The describe call returns only the fields that the user has access to in the describe result of the change event. You can describe a change event through SOAP API or REST API by using the change event name as the sObject name, such as AccountChangeEvent. See [describeSObjects()](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_calls_describesobjects.htm) in the [SOAP API Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_quickstart_intro.htm) and [sObject Describe](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_sobject_describe.htm) in the [REST API Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/intro_what_is_rest_api.htm).

When getting the change event schema corresponding to a Salesforce object, the returned schema includes all object fields, even the fields that the user doesn’t have access to. See [Get the Event Schema](https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_events_event_schema.htm) in the *Platform Events Developer Guide*..


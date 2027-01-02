---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6eaa8834e58844b22a4f79ddcf75646ee6c3b075e4524318199fc915d1bbd52c
title: Get the Event Schema with REST API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/platform-events/guides/platform-events/platform-events-event-schema-rest-api.md
canonical_url: https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-event-schema-rest-api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1deee6bd1ffea781d1c363a9b47f5611c254be1bae9f5167e4074f457dc85837
products:
  - Salesforce Platform
---

# Get the Event Schema with REST API

Use REST API `eventschema` resource to retrieve the event schema by using the event name or the schema ID.

To retrieve the event schema by schema ID, perform a GET request to this REST API resource and supply the schema ID: `/services/data/vXX.X/event/eventSchema/schemaId`. For more information, see [Platform Event Schema by Schema ID](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_event_eventschema.htm) in the *REST API Developer Guide*.

To retrieve the event schema by event name, perform a GET request to this REST API resource and supply the event name: `/services/data/vXX.X/sobjects/eventName/eventSchema`. For more information, see [Platform Event Schema by Event Name](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_sobject_eventschema.htm) in the [REST API Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/).

When the schema changes, for example, after an administrator adds a field to the platform event definition, the schema ID changes. You can determine if the schema changed by comparing the schema ID with the previous schema ID value.


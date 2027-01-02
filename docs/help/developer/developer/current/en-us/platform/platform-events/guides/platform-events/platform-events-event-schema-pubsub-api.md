---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5a87270f18a07016371bb788aa9fc16bf055d5b6d1bd06f9dd33b64dba84d640
title: Get the Event Schema with Pub/Sub API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/platform-events/guides/platform-events/platform-events-event-schema-pubsub-api.md
canonical_url: https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-event-schema-pubsub-api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3fed70ac93e0ed74cddb1e4d4b6eea1fa93c13931befc4fd80eb55933c751a2d
products:
  - Salesforce Platform
---

# Get the Event Schema with Pub/Sub API

Use Pub/Sub API to retrieve the event schema with the `GetSchema` RPC method and pass in a schema ID.

Because the schema typically doesn’t change often, we recommend that you call `GetSchema` once and use the returned schema for all operations. If the event schema changes, for example, when an administrator adds a field to the event definition, the schema ID changes. We recommend that you store the schema ID and compare it with the latest schema ID. If the schema ID changes, call `GetSchema` to retrieve the new schema.

```nolang
rpc GetSchema (SchemaRequest) returns (SchemaInfo);
```

For more information, see [GetSchema RPC Method](https://developer.salesforce.com/docs/platform/pub-sub-api/references/methods/getschema-rpc.html) in the [Pub/Sub API Developer Guide](https://developer.salesforce.com/docs/platform/pub-sub-api/overview).


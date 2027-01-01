---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f6ab0bb4b441ae10216d6cdef0c9bc2b2bd4d70203c855bcee498823572a75a6
title: Streamline Flow Integrations with External Services Support for Any Type
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_ext_services_any_type_support.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_ext_services_any_type_support.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 28446b9ebd2af278bde4fa530113bad4a05035868665e8d532c2672e665d282f
description: "You can now create an external service based on an OpenAPI schema that supports any shape by using schema: {}. When you use the external service action in Flow, you don’t need an Apex class or a Transform element. The data is sent directly to the external endpoint regardless of the objects, fields, and values it contains. If the schema of your data changes, flows continue to work. You save time and effort because Flow integrations are easier to create and maintain."
products:
  - Cross Cloud
release: "264"
---
# Streamline Flow Integrations with External Services Support for Any Type

You can now create an external service based on an OpenAPI schema that supports any shape by using schema: {}. When you use the external service action in Flow, you don’t need an Apex class or a Transform element. The data is sent directly to the external endpoint regardless of the objects, fields, and values it contains. If the schema of your data changes, flows continue to work. You save time and effort because Flow integrations are easier to create and maintain.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions that have Data 360 provisioned in API version 68.0 and later.

**Why:** Previously, sending a record to an external endpoint required an Apex class that matched the record field-for-field, a Transform element to copy every field, and manually maintaining that class whenever the schema changed.

**How:** In your OpenAPI Schema (OAS), register your external endpoint with `schema: {}` for the request body parameter. In Flow Builder, connect the record variable directly to the external service action’s body input. Flow automatically serializes the record to JSON and sends it to your endpoint. You can use this capability in activation-triggered flows and standard flows. Keep in mind that the external API must handle any data validation.

You can also use a mixed structure in your spec that combines typed parameters with an any type body. For example, define typed query parameters, path parameters, or headers for event metadata while keeping the request body as any type.

#### See Also

- [_Salesforce Help_: Schema Definitions](https://help.salesforce.com/s/articleView?id=platform.external_services_schema_def_definition.htm&type=5&language=en_US)
- [_Salesforce Help_: Configure an HTTP Callout Action](https://help.salesforce.com/s/articleView?id=platform.flow_http_callout_configure.htm&type=5&language=en_US)
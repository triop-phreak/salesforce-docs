---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 93c6b30749605b207e53b00ea54afa5b901181d5323f06f50498e6a6a0b6ba75
title: Schema Update Support
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/external_services_appendix_update_schema.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.external_services_appendix_update_schema.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dea354845a7c0edf75bf3574cb3c6572f933481965888f5ac72c461563ec6321
description: You can register an updated schema version that includes supported changes to active and inactive components. This section provides details about whether changes are supported.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Schema Update Support

You can register an updated schema version that includes _supported_ changes to active and inactive components. This section provides details about whether changes are supported.

## Supported

Adding:

- Actions / Operations
- Objects
- Properties
- Parameters

Deleting:

- Operations: inactive operations
- Parameters: required parameters from inactive operations
- Parameters: optional parameters from active or inactive operations
- Properties: required properties from inactive objects
- Properties: optional properties from active or inactive objects

Deleting parameters or properties can lead to errors in flows, Apex, Agentforce agents, or other components that reference them. Inspect your integrations for any errors due to these changes.

Changing:

- The description or example, which doesn't affect the name
- Changing the casing of an operation, parameter, object or property name

To edit a registration, or to update a schema with a new version, see [Manage External Services](https://help.salesforce.com/s/articleView?id=platform.external_services_view_edit.htm&release=264.0.0&type=5 "Find services that you already registered, view actions for a service, edit, clone, and delete a service. You can update a registered schema version currently in use in flow or Apex, if the update includes supported components.").

## Not Supported

Deleting or omitting:

- Active operations
- Required parameters from active operations
- Required properties from active objects
- Objects that are referenced by active operations

Changing:

- A name change is considered deleting the element with that name and adding the element with the new name.
- A required property or required parameter type change is allowed only for inactive operations and objects.
- An optional property or optional parameter type change is allowed. Errors can result in flows, Apex, Agentforce agents, or other components that reference them. Inspect your integrations for any errors due to type changes.
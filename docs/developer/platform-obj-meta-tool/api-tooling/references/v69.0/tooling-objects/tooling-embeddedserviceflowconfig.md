---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a7491ae9b35c59e4925f9340ea5a4d9bef35433015d454ce29d7de0e8f57b738
title: EmbeddedServiceFlowConfig
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v69.0/tooling-objects/tooling-embeddedserviceflowconfig.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-embeddedserviceflowconfig.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b36a464c34cf88ec5b93350da3de30f6031ab93d3b9a4e43ff1004412254a1d1
products:
  - Salesforce Platform
---
# EmbeddedServiceFlowConfig

Represents whether an Embedded Service Flow feature is enabled or not.

## Version

Introduced in API version 45.0.

## Supported SOAP API Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE`, `GET`, `HEAD`, `PATCH`, `POST`, `Query`

## Special Access Rules
- To access this type, you need the Customize Application user permission.

## Fields

### EmbeddedServiceConfigId

- **Type:** reference
- **Required:** No
- **Properties:** Filter, Group, Sort
- **Description:** The unique ID of an [EmbeddedServiceConfig](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-embeddedserviceconfig.md) (the Embedded Service deployment) that the flow config is associated with.
- **Relationship name:** EmbeddedServiceConfig
- **Relationship type:** relationship
- **Refers to:** [EmbeddedServiceConfig](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-embeddedserviceconfig.html)

### Enabled

- **Type:** boolean
- **Required:** No
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Specifies whether the embedded flow is enabled (`true`) or not (`false`). Defaults to `false`.
- **Default value:** false

### FullName

- **Type:** string
- **Required:** No
- **Properties:** Create, Group, Nillable
- **Description:** The full name of the parent object [EmbeddedServiceConfig in Metadata API](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_embeddedserviceconfig.htm). The full name can include a namespaceprefix.

Query this field only if the query result contains no more than one record. Otherwise, an error is returned. If more than one record exists, use multiple queries to retrieve the records. This limit protects performance.

### Metadata

- **Type:** complexvalue
- **Required:** No
- **Properties:** Create, Nillable, Update
- **Description:** The embedded service flow config's metadata.

Query this field only if the query result contains no more than one record. Otherwise, an error is returned. If more than one record exists, use multiple queries to retrieve the records. This limit protects performance.

## Usage

To get a Flow feature working, you need three things: an [EmbeddedServiceConfig](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-embeddedserviceconfig.md) deployment, an EmbeddedServiceFlowConfig record, and an [EmbeddedServiceFlow](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-embeddedserviceflow.md) record with the type set to `FL_Flow`. The EmbeddedServiceFlowConfig record controls whether the Flow feature associated with this deployment is enabled or disabled.


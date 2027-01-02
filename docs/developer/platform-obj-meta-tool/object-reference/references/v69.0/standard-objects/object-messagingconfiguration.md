---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 84ee16a25bd187fb37dc8c7c85278561ca10aeaba0d1d38ab1d8f28e159033cc
title: MessagingConfiguration
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-messagingconfiguration.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-messagingconfiguration.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dc9199707e9baa46ac7f1b4e10b4ea9945bc33d3fba897ced9da47faceb1ffd1
products:
  - Salesforce Platform
---
# MessagingConfiguration

Represents the details for a Messaging configuration.

## Version

Introduced in API version 44.0.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`

## Fields

### DeveloperName

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** The API name for this Messaging configuration.

  **note:** Only users with View DeveloperName OR View Setup and Configuration permission can view, group, sort, and filter this field.

### Language

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The language of this Messaging configuration.

### MasterLabel

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** The label for the Messaging configuration.

### MessagingServiceUrl

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The URL for the Messaging service.

### ProvisioningServiceUrl

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The URL for the provisioning service.


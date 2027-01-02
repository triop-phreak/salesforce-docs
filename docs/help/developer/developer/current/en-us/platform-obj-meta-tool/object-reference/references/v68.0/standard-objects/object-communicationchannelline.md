---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e00a1502cd79b663f1917d4310a51f9c4d694567eb7b3622ac55366841580262
title: CommunicationChannelLine
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-communicationchannelline.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-communicationchannelline.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 27e5181e1b6719b095cce9dd7d6a73049b5e5105e4e907a9bb5ae217a4ed9428
products:
  - Salesforce Platform
---
# CommunicationChannelLine

## Version

Introduced in API version 65.0.

## Supported Calls

`create()`, `describeSObjects()`, `retrieve()`, `search()`, `update()`, `upsert()`

## Fields

### AggregatorName

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 65.0

### CallDirectionInbound

- **Type:** boolean

### CallDirectionOutbound

- **Type:** boolean

### CapabilityTypeSMS

- **Type:** boolean

### CapabilityTypeVoice

- **Type:** boolean

### CapabilityTypeWhatsAppMessage

- **Type:** boolean

### CapabilityTypeWhatsAppVoice

- **Type:** boolean

### CliStatus

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 68.0

### Code

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Introduced:** API version 65.0

### CodeAcquisitionType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 67.0

### CodeFeature

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 65.0

### CodeProvider

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 65.0

### CodeProvisioningStatus

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 65.0

### CodeStatus

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 65.0

### CodeSubType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 65.0

### CommunicationChannelLineType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 65.0

### Country

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Introduced:** API version 65.0

### DeveloperName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The unique name of the object in the API. The name:
- must be 40 characters or fewer
- must begin with a letter
- can contain only underscores and alphanumeric characters
- can't include spaces
- can't end with an underscore
- can't contain 2 consecutive underscores
In managed packages, this field prevents naming conflicts on package installations. With this field, a developer can change the object's name in a managed package and the changes are reflected in a subscriber's organization.

### IsMigrationComplete

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 66.0

### Language

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The combined language and locale ISO code, which controls the language of the Communication Channel Line.

### MasterLabel

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The label for this Communication Channel Line value. This display value is the internal label that doesn't get translated.

### ProcuredDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 65.0

### RegulatoryStatus

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 65.0

### SourceCountryCode

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 65.0

### TelephonyProviderId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 68.0
- **Relationship name:** TelephonyProvider
- **Relationship type:** relationship
- **Refers to:** TelephonyProvider

### VoiceEdgeLocation

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Introduced:** API version 66.0


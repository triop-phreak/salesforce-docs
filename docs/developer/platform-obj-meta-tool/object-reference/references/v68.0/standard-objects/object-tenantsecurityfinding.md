---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1b55e2f8f438160198fba8830904b01e8bf8f98f4e8c9747cdb261defa0967b5
title: TenantSecurityFinding
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-tenantsecurityfinding.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-tenantsecurityfinding.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 14169bbf2cbc721757f351ffb43bf2d953efd5696ca689705859656ca3cda860
products:
  - Salesforce Platform
---
# TenantSecurityFinding

## Version

Introduced in API version 66.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### ConfidenceScore

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update

### Description

- **Type:** textarea
- **Properties:** Create, Nillable, Update

### DetectedUserId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Relationship name:** DetectedUser
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### EventData

- **Type:** textarea
- **Properties:** Create, Update

### EventIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update

### EventSeverity

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### FindingCategory

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update

### FindingTimestamp

- **Type:** datetime
- **Properties:** Create, Filter, Sort, Update

### IsTest

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 68.0
- **Default value:** false

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the Security Center Finding.

### SessionKey

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### Source

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update

### SourceLatitude

- **Type:** double
- **Properties:** Create, Update

### SourceLocation

- **Type:** location
- **Properties:** Nillable

### SourceLongitude

- **Type:** double
- **Properties:** Create, Update

### SourceXyzEncoded

- **Type:** string
- **Properties:** Nillable


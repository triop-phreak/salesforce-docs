---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2a8cd2a453f7a8f2fba51da95fe39845ff3fc6b48511062df1f8b4acd21448d2
title: PlatformComputeApp
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v68.0/tooling-objects/tooling-platformcomputeapp.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-platformcomputeapp.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8375e6e77681fa5139e1998ca0418655e5cf79b6d44c0863e6c6b605de00fa57
products:
  - Salesforce Platform
---
# PlatformComputeApp

## Version

Introduced in API version 68.0.

## Supported SOAP API Calls

`describeLayout()`, `describeSObjects()`, `query()`, `retrieve()`

## Supported REST API Methods

`GET`, `HEAD`, `Query`

## Fields

### CurrentBuildId

- **Type:** reference
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Relationship name:** CurrentBuild
- **Relationship type:** relationship
- **Refers to:** PlatformComputeAppBuild

### Description

- **Type:** textarea
- **Required:** No
- **Properties:** Filter, Nillable, Sort

### DeveloperName

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Sort
- **Description:** The unique name for the Platform Compute App object.

### ExternalAppIdentifier

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, idLookup, Nillable, Sort

### ExternalServiceRegistrationId

- **Type:** reference
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Relationship name:** ExternalServiceRegistration
- **Relationship type:** relationship
- **Refers to:** [ExternalServiceRegistration](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-externalserviceregistration.html)

### Language

- **Type:** picklist
- **Required:** No
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** The language of the Platform Compute App.
- **Possible values:**
  - **en_US** — English
  - **de** — German
  - **es** — Spanish
  - **fr** — French
  - **it** — Italian
  - **ja** — Japanese
  - **sv** — Swedish
  - **ko** — Korean
  - **zh_TW** — Chinese (Traditional)
  - **zh_CN** — Chinese (Simplified)
  - **pt_BR** — Portuguese (Brazil)
  - **nl_NL** — Dutch
  - **da** — Danish
  - **th** — Thai
  - **fi** — Finnish
  - **ru** — Russian
  - **es_MX** — Spanish (Mexico)
  - **no** — Norwegian

### MasterLabel

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Sort
- **Description:** Label for the Platform Compute App. In the UI, this field is MasterLabel.

### Status

- **Type:** picklist
- **Required:** No
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Possible values:**
  - **Uploaded** — Uploaded
  - **Deploying** — Deploying
  - **Active** — Active
  - **Failed** — Failed
  - **Pending** — Pending

### StatusReason

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort


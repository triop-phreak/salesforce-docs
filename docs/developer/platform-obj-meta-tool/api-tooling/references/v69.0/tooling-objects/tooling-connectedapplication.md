---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9588257c9ce73977af8f7c205924fc91bf6a8e3378fa31eacf0f5aeaebf1611e
title: ConnectedApplication
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v69.0/tooling-objects/tooling-connectedapplication.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-connectedapplication.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f18a30380597eb1b9d09f8204d3379dba705781e80dc0797bf5ca617a94a640d
products:
  - Salesforce Platform
---
# ConnectedApplication

For internal use only.

## Version

Introduced in API version 37.0.

## Supported SOAP API Calls

`describeSObjects()`, `query()`, `retrieve()`, `search()`

## Supported REST API Methods

`GET`, `HEAD`, `Query`

## Fields

### ConnAppPluginClassId

- **Type:** reference
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 37.0
- **Relationship name:** ConnAppPluginClassId
- **Relationship type:** relationship
- **Refers to:** [ApexClass](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-apexclass.html)

### ContactEmail

- **Type:** email
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 37.0

### ContactPhone

- **Type:** phone
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 37.0

### Description

- **Type:** string
- **Required:** No
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 37.0

### DeveloperName

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 37.0
- **Description:** The unique name for the Connected App object.

### ExecutionUserId

- **Type:** reference
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 37.0
- **Relationship name:** ExecutionUserId
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-user.html)

### IconUrl

- **Type:** url
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 37.0

### InfoUrl

- **Type:** url
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 37.0

### LogoUrl

- **Type:** url
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 37.0

### MobileSessionTimeout

- **Type:** picklist
- **Required:** No
- **Properties:** Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
- **Possible values:**
  - **1** — 1 minute
  - **5** — 5 minutes
  - **10** — 10 minutes (default)
  - **30** — 30 minutes
  - **60** — 60 minutes
  - **120** — 120 minutes
  - **180** — 180 minutes
  - **240** — 240 minutes
- **Default value:** 10

### MobileStartUrl

- **Type:** url
- **Required:** No
- **Properties:** Filter, Nillable, Sort

### Name

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, idLookup, Sort

### NamedUserUvidTimeout

- **Type:** picklist
- **Required:** No
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 58.0
- **Possible values:**
  - **1** — 1 Minute
  - **5** — 5 Minutes
  - **10** — 10 Minutes
  - **15** — 15 Minutes
  - **30** — 30 Minutes
  - **60** — 1 Hour
  - **90** — 90 Minutes
  - **120** — 2 Hours
  - **240** — 4 Hours
  - **480** — 8 Hours
  - **720** — 12 Hours

### OptionsAllowAdminApprovedUsersOnly

- **Type:** boolean
- **Required:** No
- **Properties:** Filter

### OptionsCodeCredentialGuestEnabled

- **Type:** boolean
- **Required:** No
- **Properties:** Filter

### OptionsFullContentPushNotifications

- **Type:** boolean
- **Required:** No
- **Properties:** Filter

### OptionsHasSessionLevelPolicy

- **Type:** boolean
- **Required:** No
- **Properties:** Filter

### OptionsIsInternal

- **Type:** boolean
- **Required:** No
- **Properties:** Filter

### OptionsRefreshTokenValidityMetric

- **Type:** boolean
- **Required:** No
- **Properties:** Filter

### OptionsTokenExchangeManageBitEnabled

- **Type:** boolean
- **Required:** No
- **Properties:** Filter

### PinLength

- **Type:** picklist
- **Required:** No
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Possible values:**
  - **4** — 4
  - **5** — 5
  - **6** — 6
  - **7** — 7
  - **8** — 8

### RefreshTokenValidityPeriod

- **Type:** int
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort

### SamlLoginInformation

- **Type:** string
- **Required:** No
- **Properties:** Nillable, Sort
- **Introduced:** API version 37.0

### SessionPolicyAction

- **Type:** picklist
- **Required:** No
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 37.0
- **Possible values:**
  - **Block** — Block
  - **RaiseSessionLevel** — RaiseSessionLevel
  - **StepUpMFA** — StepUpMFA

### SessionTimeout

- **Type:** picklist
- **Required:** No
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 37.0
- **Possible values:**
  - **15** — 15 minutes
  - **30** — 30 minutes
  - **60** — 1 hour
  - **120** — 2 hours
  - **240** — 4 hours
  - **480** — 8 hours
  - **720** — 12 hours

### StartUrl

- **Type:** url
- **Required:** No
- **Properties:** Filter, Nillable, Sort

### UvidTimeout

- **Type:** picklist
- **Required:** No
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 57.0
- **Possible values:**
  - **1** — 1 Minute
  - **5** — 5 Minutes
  - **10** — 10 Minutes
  - **15** — 15 Minutes
  - **30** — 30 Minutes
  - **60** — 1 Hour
  - **90** — 90 Minutes
  - **120** — 2 Hours
  - **240** — 4 Hours
  - **480** — 8 Hours
  - **720** — 12 Hours

### Version

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 37.0


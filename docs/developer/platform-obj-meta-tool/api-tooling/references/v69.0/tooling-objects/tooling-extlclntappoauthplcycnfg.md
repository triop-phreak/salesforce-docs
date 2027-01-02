---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ea2841f027b51f53728126dd50bdc9a03386ed59110b56cc5e3eaf427c0a911e
title: ExtlClntAppOauthPlcyCnfg
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v69.0/tooling-objects/tooling-extlclntappoauthplcycnfg.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-extlclntappoauthplcycnfg.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9daba881a4312b5ae33a4b5deadc6c187e4e436dfffe1da6ea4bb37943736c52
products:
  - Salesforce Platform
---

# ExtlClntAppOauthPlcyCnfg

## Version

Introduced in API version 67.0.

## Supported SOAP API Calls

`describeSObjects()`, `query()`, `retrieve()`

## Supported REST API Methods

`GET`, `HEAD`, `Query`

## Fields

### ApexHandlerId

- **Type:** reference
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 61.0
- **Relationship name:** ApexHandler
- **Relationship type:** relationship
- **Refers to:** [ApexClass](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-apexclass.html)

### ClientCredentialsFlowUser

- **Type:** email
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 60.0

### DeveloperName

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Sort
- **Description:** The unique name for the External Client App OAuth Policy Configuration object.

### ExecuteHandlerAsId

- **Type:** reference
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 61.0
- **Relationship name:** ExecuteHandlerAs
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-user.html)

### ExternalClientApplicationId

- **Type:** reference
- **Required:** No
- **Properties:** Filter, Group, Sort
- **Relationship name:** ExternalClientApplication
- **Relationship type:** relationship
- **Refers to:** ExternalClientApplication

### ExtlClntAppOauthSettingsId

- **Type:** reference
- **Required:** No
- **Properties:** Filter, Group, Sort
- **Introduced:** API version 58.0
- **Relationship name:** ExtlClntAppOauthSettings
- **Relationship type:** relationship
- **Refers to:** ExtlClntAppOauthSettings

### GuestJwtSessionTimeoutType

- **Type:** picklist
- **Required:** No
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 65.0
- **Possible values:**
  - **UserSession** — Use the user’s default session timeout:
  - **Custom** — Set app-specific token timeout:

### GuestJwtTimeout

- **Type:** picklist
- **Required:** No
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 61.0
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

### IpRelaxationPolicyType

- **Type:** picklist
- **Required:** No
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Possible values:**
  - **Enforce** — Enforce IP restrictions
  - **Bypass2Factor** — Relax IP restrictions for activated devices
  - **Bypass** — Relax IP restrictions
  - **EnforceRelaxRefresh** — Enforce IP restrictions, but relax for refresh tokens

### IsClientCredentialsFlowEnabled

- **Type:** boolean
- **Required:** No
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 60.0
- **Default value:** false

### IsGuestCodeCredFlowEnabled

- **Type:** boolean
- **Required:** No
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 61.0
- **Default value:** false

### IsTokenExchangeFlowEnabled

- **Type:** boolean
- **Required:** No
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 60.0
- **Default value:** false

### Language

- **Type:** picklist
- **Required:** No
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** The language of the External Client App OAuth Policy Configuration.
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
- **Description:** Label for the External Client App OAuth Policy Configuration. In the UI, this field is MasterLabel.

### NamedUserJwtSessionTimeoutType

- **Type:** picklist
- **Required:** No
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 65.0
- **Possible values:**
  - **UserSession** — Use the user’s default session timeout:
  - **Custom** — Set app-specific token timeout:

### NamedUserJwtTimeout

- **Type:** picklist
- **Required:** No
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 61.0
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

### PermittedUsersPolicyType

- **Type:** picklist
- **Required:** No
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Possible values:**
  - **AllSelfAuthorized** — 0
  - **AdminApprovedPreAuthorized** — 1

### PolicyAction

- **Type:** picklist
- **Required:** No
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 58.0
- **Possible values:**
  - **Block** — Block
  - **RaiseSessionLevel** — RaiseSessionLevel
  - **StepUpMFA** — StepUpMFA

### RefreshTokenPolicyType

- **Type:** picklist
- **Required:** No
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Possible values:**
  - **Infinite** — -1
  - **Zero** — 0
  - **SpecificLifetime** — 1
  - **SpecificInactivity** — 2

### RefreshTokenValidityPeriod

- **Type:** int
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort

### RefreshTokenValidityUnit

- **Type:** picklist
- **Required:** No
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Possible values:**
  - **Days** — Day(s)
  - **Hours** — Hour(s)
  - **Months** — Month(s)

### RequiredSessionLevel

- **Type:** picklist
- **Required:** No
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 58.0
- **Possible values:**
  - **LOW** — LOW
  - **STANDARD** — STANDARD
  - **HIGH_ASSURANCE** — HIGH_ASSURANCE

### SessionTimeoutInMinutes

- **Type:** int
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 58.0

### SingleLogoutUrl

- **Type:** url
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort

### StartUrl

- **Type:** url
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort


---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 40ddd75bba2448a687e91e17e5fddd00c74d3497f7da1158bd9d31b769a193e6
title: ExtlClntAppOauthPlcyCnfg
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-extlclntappoauthplcycnfg.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-extlclntappoauthplcycnfg.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bcb14c7c6108ab935a8a13a57265d42c12a4e574a1aa4b75761215dc875eb073
products:
  - Salesforce Platform
---
# ExtlClntAppOauthPlcyCnfg

For internal use only.

## Version

Introduced in API version 57.0.

## Supported Calls

`describeSObjects()`, `retrieve()`

## Fields

### ApexHandlerId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 61.0
- **Relationship name:** ApexHandler
- **Relationship type:** relationship
- **Refers to:** [ApexClass](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-apexclass.html)

### ClientCredentialsFlowUser

- **Type:** email
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 60.0

### DeveloperName

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** The unique name of the object in the API. The name:
- must be 40 characters or fewer
- must begin with a letter
- can contain only underscores and alphanumeric characters
- can't include spaces
- can't end with an underscore
- can't contain 2 consecutive underscores
In managed packages, this field prevents naming conflicts on package installations. With this field, a developer can change the object's name in a managed package and the changes are reflected in a subscriber's organization.

### ExecuteHandlerAsId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 61.0
- **Relationship name:** ExecuteHandlerAs
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### ExternalClientApplicationId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Relationship name:** ExternalClientApplication
- **Relationship type:** relationship
- **Refers to:** [ExternalClientApplication](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-externalclientapplication.html)

### ExtlClntAppOauthSettingsId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Introduced:** API version 58.0
- **Relationship name:** ExtlClntAppOauthSettings
- **Relationship type:** relationship
- **Refers to:** [ExtlClntAppOauthSettings](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-extlclntappoauthsettings.html)

### GuestJwtSessionTimeoutType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 65.0

### GuestJwtTimeout

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 61.0

### IpRelaxationPolicyType

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort

### IsClientCredentialsFlowEnabled

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 60.0

### IsGuestCodeCredFlowEnabled

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 61.0

### IsNamedUserJwtEnabled

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 61.0

### IsTokenExchangeFlowEnabled

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 60.0

### Language

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The combined language and locale ISO code, which controls the language of the External Client App OAuth Policy Configuration.

### MasterLabel

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** The label for this External Client App OAuth Policy Configuration value. This display value is the internal label that doesn't get translated.

### NamedUserJwtSessionTimeoutType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 65.0

### NamedUserJwtTimeout

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 61.0

### PermittedUsersPolicyType

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort

### PolicyAction

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 58.0

### RefreshTokenPolicyType

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort

### RefreshTokenValidityPeriod

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort

### RefreshTokenValidityUnit

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort

### RequiredSessionLevel

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 58.0

### SessionTimeoutInMinutes

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 58.0

### SingleLogoutUrl

- **Type:** url
- **Properties:** Filter, Group, Nillable, Sort

### StartUrl

- **Type:** url
- **Properties:** Filter, Group, Nillable, Sort


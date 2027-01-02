---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b480532aaa4e0dd96064de6c0c0d233724800b791aae20ee093ef674ad51505c
title: ExtlClntAppOauthSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-extlclntappoauthsettings.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-extlclntappoauthsettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 99ac7dc5fc28d94368afaf26839e2c19128b602652d3fb2b92cdef035d339698
products:
  - Salesforce Platform
---
# ExtlClntAppOauthSettings

For internal use only.

## Version

Introduced in API version 57.0.

## Supported Calls

`describeSObjects()`, `retrieve()`

## Fields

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

### ExternalClientApplicationId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Relationship name:** ExternalClientApplication
- **Relationship type:** relationship
- **Refers to:** [ExternalClientApplication](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-externalclientapplication.html)

### ExtlClntAppOauthOptionsFirstPartyAppEnabled

- **Type:** boolean

### Language

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The combined language and locale ISO code, which controls the language of the External Client App Oauth Settings.

### MasterLabel

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** The label for this External Client App Oauth Settings value. This display value is the internal label that doesn't get translated.

### NamespacePrefix

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The namespace prefix that is associated with this object. Each Developer Edition org that creates a managed package has a unique namespace prefix. Limit 15 characters. You can refer to a component in a managed package by using the namespacePrefix__componentName notation. The namespace prefix can have one of the following values. In Developer Edition orgs, NamespacePrefix is set to the namespace prefix of the org for all objects that support it, unless an object is in an installed managed package. In that case, the object has the namespace prefix of the installed managed package. This field's value is the namespace prefix of the Developer Edition org of the package developer. In orgs that are not Developer Edition orgs, NamespacePrefix is set only for objects that are part of an installed managed package. All other objects have no namespace prefix.

### OauthScopesA2A_API

- **Type:** boolean

### OauthScopesADDRESS

- **Type:** boolean

### OauthScopesAPI

- **Type:** boolean

### OauthScopesCDP_API

- **Type:** boolean

### OauthScopesCDP_CALCULATED_INSIGHT_API

- **Type:** boolean

### OauthScopesCDP_IDENTITYRESOLUTION_API

- **Type:** boolean

### OauthScopesCDP_INGEST_API

- **Type:** boolean

### OauthScopesCDP_PROFILE_API

- **Type:** boolean

### OauthScopesCDP_QUERY_API

- **Type:** boolean

### OauthScopesCDP_SEGMENT_API

- **Type:** boolean

### OauthScopesCHATBOT_API

- **Type:** boolean

### OauthScopesCHATTER_REST_API

- **Type:** boolean

### OauthScopesCMDB_DISCOVERY_API

- **Type:** boolean

### OauthScopesCONTENT

- **Type:** boolean

### OauthScopesCUSTOM_PERMISSIONS

- **Type:** boolean

### OauthScopesDATA_CLOUD_USER_CLAIMS

- **Type:** boolean

### OauthScopesECLAIR_REST_API

- **Type:** boolean

### OauthScopesEINSTEIN_GPT_API

- **Type:** boolean

### OauthScopesEMAIL

- **Type:** boolean

### OauthScopesFORGOT_PASSWORD

- **Type:** boolean

### OauthScopesFULL

- **Type:** boolean

### OauthScopesHUB_API

- **Type:** boolean

### OauthScopesINTERACTION_API

- **Type:** boolean

### OauthScopesLIGHTNING

- **Type:** boolean

### OauthScopesMCP_API

- **Type:** boolean

### OauthScopesOFFLINE_ACCESS

- **Type:** boolean

### OauthScopesOPENID

- **Type:** boolean

### OauthScopesPARDOT_API

- **Type:** boolean

### OauthScopesPHONE

- **Type:** boolean

### OauthScopesPROFILE

- **Type:** boolean

### OauthScopesPWDLESS_LOGIN_API

- **Type:** boolean

### OauthScopesREFRESH_TOKEN

- **Type:** boolean

### OauthScopesSCRT_API

- **Type:** boolean

### OauthScopesSEMANTIC_LAYER_API

- **Type:** boolean

### OauthScopesSFAP_API

- **Type:** boolean

### OauthScopesSSO

- **Type:** boolean

### OauthScopesUSER_REGISTRATION_API

- **Type:** boolean

### OauthScopesVF

- **Type:** boolean

### OauthScopesWAVE_REST_API

- **Type:** boolean

### OauthScopesWEB

- **Type:** boolean

### SingleLogoutUrl

- **Type:** url
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 59.0


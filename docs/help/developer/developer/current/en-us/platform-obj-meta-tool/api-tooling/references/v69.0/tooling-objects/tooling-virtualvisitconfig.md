---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9ad3da7bc259d4f53cc3b08d0a3bc6db539796e6355f6fd5689dfd3f1b242b59
title: VirtualVisitConfig
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v69.0/tooling-objects/tooling-virtualvisitconfig.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-virtualvisitconfig.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8b5482146770f0b743c164f5b91987b8c0a95f679f353ac26fb0cc671d60608b
products:
  - Salesforce Platform
---

# VirtualVisitConfig

Represents the configuration of an external video provider, which relays events from Salesforce to the provider.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Version

Introduced in API version 54.0.

## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE`, `GET`, `HEAD`, `PATCH`, `POST`, `Query`

## Fields

### ComprehendServiceType

- **Type:** picklist
- **Required:** No
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Specifies the type of service used to convert speech into text or to analyze the converted speech text.
- **Possible values:**
  - **ComprehendService** — Transcribe
  - **ComprehendMedicalService** — Transcribe Medical

### DeveloperName

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Sort
- **Description:** The unique name for the VirtualVisitConfig object.

Required. The unique name of the object in the API. This name can contain only underscores and alphanumeric characters, and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. In managed packages, this field prevents naming conflicts on package installations. With this field, a developer can change the object’s name in a managed package and the changes are reflected in a subscriber’s organization. Label is **Record Type Name**.

### ExperienceCloudSiteUrl

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The URL of the Digital Experience site where the Video Call component is available to portal or guest users.

### ExternalRoleIdentifier

- **Type:** string
- **Required:** No
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 56.0
- **Description:** Enter the ID of the role that's used to allow users join a video call and to grant them temporary access to certain functions needed to participate in the call.

### FullName

- **Type:** string
- **Required:** No
- **Properties:** Create, Group, Nillable
- **Introduced:** API version 54.0
- **Description:** The full name of the associated VirtualVisitConfig in Metadata API. The full name can include a namespaceprefix.

Query this field only if the query result contains no more than one record. Otherwise, an error is returned. If more than one record exists, use multiple queries to retrieve the records. This limit protects performance.

### Language

- **Type:** picklist
- **Required:** No
- **Properties:** Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The language of the VirtualVisitConfig.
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

### ManageableState

- **Type:** picklist
- **Required:** No
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Indicates the manageable state of the specified component that is contained in a package:
- **Possible values:**
  - **beta** — beta — Managed-Beta
  - **deleted** — deleted — Managed-Proposed-Deleted
  - **deprecated** — deprecated — Managed-Proposed-Deprecated
  - **deprecatedEditable** — deprecatedEditable — SecondGen-Installed-Deprecated
  - **installed** — installed — Managed-Installed
  - **installedEditable** — installedEditable — SecondGen-Installed-Editable
  - **released** — released — Managed-Released
  - **unmanaged** — unmanaged

### MasterLabel

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Sort
- **Description:** Label for the VirtualVisitConfig. In the UI, this field is Virtual Visit Config.

### MessagingRegion

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 57.0
- **Description:** Specifies the region in which the waiting room and messaging channel data is processed and stored.

### Metadata

- **Type:** complexvalue
- **Required:** No
- **Properties:** Create, Nillable, Update
- **Introduced:** API version 54.0
- **Description:** The VirtualVisitConfig’s metadata.

### NamedCredentialId

- **Type:** reference
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The named credential record that's used to authenticate and authorize an account of the video call vendor.

This field is a relationship field.
- **Relationship name:** NamedCredential
- **Relationship type:** relationship
- **Refers to:** [NamedCredential](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-namedcredential.html)

### NamespacePrefix

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The namespace prefix associated with this object. Each Developer Edition organization that creates a managed package has a unique namespace prefix. Limit: 15 characters. You can refer to a component in a managed package by using the `namespacePrefix__componentName` notation.

The namespace prefix can have one of the following values:

- In Developer Edition organizations, the namespace prefix is set to the namespace prefix of the organization for all objects that support it. There is an exception if an object is in an installed managed package. In that case, the object has the namespace prefix of the installed managed package. This field’s value is the namespace prefix of the Developer Edition organization of the package developer.
- In organizations that are not Developer Edition organizations, `NamespacePrefix` is only set for objects that are part of an installed managed package. There is no namespace prefix for all other objects.

### StorageBucketName

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The name of the storage bucket that stores the meeting transcript.

### UsageType

- **Type:** picklist
- **Required:** No
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The name of the Salesforce feature for which the video call configuration record is created.
- **Possible values:**
  - **CHIME** — Chime
  - **INTELLIGENT_FORM_READER** — Intelligent Form Reader
  - **SENTIMENT_ANALYSIS** — Sentiment Analysis
  - **KEY_PHRASE_EXTRACTION** — Key Phrase Extraction
  - **ENTITY_DETECTION** — Entity Detection

### VideoCallApptTypeValue

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 55.0
- **Description:** The Default Appointment Type picklist values from the Service Appointment object that represent a video appointment type. Use semicolons to separate multiple values.

### VideoControlRegion

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 57.0
- **Description:** Specifies the region through which API calls related to Video Calls are made.

### VisitRegion

- **Type:** picklist
- **Required:** No
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Specifies the region through which the Video Call video and audio data are processed.
- **Possible values:**
  - **us-east-1** — US East (N. Virginia)
  - **us-east-2** — US East (Ohio)
  - **us-west-1** — US West (N. California)
  - **us-west-2** — US West (Oregon)
  - **af-south-1** — Africa (Cape Town)
  - **ap-east-1** — Asia Pacific (Hong Kong)
  - **ap-south-1** — Asia Pacific (Mumbai)
  - **ap-northeast-1** — Asia Pacific (Tokyo)
  - **ap-northeast-2** — Asia Pacific (Seoul)
  - **ap-northeast-3** — Asia Pacific (Osaka)
  - **ap-southeast-1** — Asia Pacific (Singapore)
  - **ap-southeast-2** — Asia Pacific (Sydney)
  - **ca-central-1** — Canada (Central)
  - **eu-central-1** — Europe (Frankfurt)
  - **eu-west-1** — Europe (Ireland)
  - **eu-west-2** — Europe (London)
  - **eu-west-3** — Europe (Paris)
  - **eu-south-1** — Europe (Milan)
  - **eu-north-1** — Europe (Stockholm)
  - **me-south-1** — Middle East (Bahrain)
  - **sa-east-1** — South America (São Paulo)


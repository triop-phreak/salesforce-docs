---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bb62d88e3bfa368f9abe509fb10199f5bdd6d7cd2e9b2dc5af4423169fa950e1
title: ApplicationRecordTypeConfig
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/grantmaking-dev/guides/tooling-api/tooling-api-objects-applicationrecordtypeconfig.md
canonical_url: https://developer.salesforce.com/docs/industries/grantmaking-dev/guide/tooling-api-objects-applicationrecordtypeconfig.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 24a6ec8ae74608a3a614c45ddd1f2a46a05940e79072b26d74f357172dc5b8ef
products:
  - Nonprofit
---

# ApplicationRecordTypeConfig

Represents the configuration that maps object record types to an application. This object is available in API version 57.0 and later.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE, GET, HEAD, PATCH, POST, Query`

## Special Access Rules

This object is available only if the Grantmaking license is enabled, Grantmaking is enabled, and the Manage Application system permission is assigned to users.

## Fields

### ApplicationUsageType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: Count of application records used by Grantmaking.
- **Possible values**:

  - `BA`—Benefit Assistance
  - `CCM`—Composable Case Management
  - `EDU`—Education Cloud
  - `Grantmaking`
  - `HC`—Health Cloud
  - `ERM`—Others
  - `LPI`—Public Sector Solutions

### DeveloperName

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The unqiue name for ApplicationRecordTypeConfig.

  The unique name of the object in the API. This name can contain only underscores and alphanumeric characters, and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. In managed packages, this field prevents naming conflicts on package installations. With this field, a developer can change the object’s name in a managed package and the changes are reflected in a subscriber’s organization. Label is **Record Type Name**. This field is automatically generated, but you can supply your own value if you create the record using the API.

  **note:** When creating large sets of data, always specify a unique `DeveloperName` for each record. If no `DeveloperName` is specified, performance may slow while Salesforce generates one for each record.

### Language

- **Type**: picklist
- **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: The language of the ApplicationRecordTypeConfig.
- **Possible values**:

  - The language of the account record type configuration.
  - `da`—Danish
  - `de`—German
  - `en_US`—English
  - `es`—Spanish
  - `es_MX`—Spanish (Mexico)
  - `fi`—Finnish
  - `fr`—French
  - `it`—Italian
  - `ja`—Japanese
  - `ko`—Korean
  - `nl_NL`—Dutch
  - `no`—Norwegian
  - `pt_BR`—Portuguese (Brazil)
  - `ru`—Russian
  - `sv`—Swedish
  - `th`—Thai
  - `zh_CN`—Chinese (Simplified)
  - `zh_TW`—Chinese (Traditional)

### MasterLabel

- **Type**: string
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: Label for the ApplicationRecordTypeConfig. In the UI, this field is Application Record Type Configuration.

### ObjectName

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: Objects used by Grantmaking.
- **Possible values**:

  - `IndividualApplication`—Individual Application

### RecordTypeName

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: The name of record type that was created for Individual Application.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [ApplicationRecordTypeConfigChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm)

  - : Change events are available for the object.

- [ApplicationRecordTypeConfigFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

  - : Feed tracking is available for the object.

- [ApplicationRecordTypeConfigHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

  - : History is available for tracked fields of the object.

- [ApplicationRecordTypeConfigOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_ownersharingrule.htm)

  - : Sharing rules are available for the object.

- [ApplicationRecordTypeConfigShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

  - : Sharing is available for the object.

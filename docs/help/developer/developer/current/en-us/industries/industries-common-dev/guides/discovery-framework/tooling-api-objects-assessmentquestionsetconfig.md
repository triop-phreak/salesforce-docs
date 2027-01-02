---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2ccf20d1f1d2e3fe84da498baca83402d9bda3d17cf3b8497c7468218ac27437
title: AssessmentQuestionSetConfig
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/discovery-framework/tooling-api-objects-assessmentquestionsetconfig.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/tooling-api-objects-assessmentquestionsetconfig.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a7aa3ca3f9fb398519549af857805dac4037e609bc2b7217c3cdcbea092ae1b6
products:
  - Industry Solutions
---

# AssessmentQuestionSetConfig

Reqpresents the assessment question set record metadata configuration. This object is available in API version 56.0 and later.


## Supported SOAP API Calls

`describeSObjects()`, `query()`, `retrieve()`

## Supported REST API Methods

`GET, HEAD, Query`

## Special Access Rules

To use this tooling API object, you must enable the Discovery Framework feature in your Salesforce org.

## Fields

### DeveloperName

- **Type**: string
- **Properties**: Filter, Group, Sort
- **Description**: The unique name of the object in the API. This name can contain only underscores and alphanumeric characters, and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. In managed packages, this field prevents naming conflicts on package installations. With this field, a developer can change the object’s name in a managed package and the changes are reflected in a subscriber’s organization.

  **note:** When creating large sets of data, always specify a unique DeveloperName for each record. If no DeveloperName is specified, performance slows down while Salesforce generates one for each record.

### Language

- **Type**: picklist
- **Properties**: Filter, Group, Restricted picklist, Sort
- **Description**: Language of the assessment question set.

### ManageableState

- **Type**: picklist
- **Properties**: Filter, Group, Nillable, Restricted picklist, Sort
- **Description**: Indicates the manageable state of the specified component that is contained in a package.
- **Possible values**:

  - `beta`—Managed-Beta
  - `deleted`—Managed-Proposed-Deleted
  - `deprecated`—Managed-Proposed-Deprecated
  - `deprecatedEditable`—SecondGen-Installed-Deprecated
  - `installed`—Managed-Installed
  - `installedEditable`—SecondGen-Installed-Editable
  - `released`—Managed-Released
  - `unmanaged`—Unmanaged

### MasterLabel

- **Type**: string
- **Properties**: Filter, Group, Sort
- **Description**: Label of the assessment question set.

### NamespacePrefix

- **Type**: string
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: Namespace prefix associated with this object. Each Developer Edition org that creates a managed package has a unique namespace prefix.

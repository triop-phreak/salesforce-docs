---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d9c7d97fd7c9e87546aaadc7ab30625fd374653c07cd6f67442712966ce3b142
title: PermissionSetLicenseDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-permissionsetlicensedefinition.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-permissionsetlicensedefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d901778669bbbc58a5afa2ac98c6314be338ff3d2208b8095ddabe53a0483c8e
products:
  - Salesforce Platform
---
# PermissionSetLicenseDefinition

Represents the definition of a custom permission set license, which entitles specified features in a package.

## Version

Introduced in API version 66.0.

## Supported Calls

`delete()`, `describeLayout()`, `describeSObjects()`, `query()`, `retrieve()`, `upsert()`

## Fields

### ComponentAccess

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Allows access to an associated component. Possibel values include:
- **Possible values:**
  - **None** — None
  - **Namespace** — Namespace

### DefaultTrialLengthInDays

- **Type:** int
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Required. Default trial length in days.

### DefaultTrialLicenseCount

- **Type:** int
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Required. Default number of trial licenses provisioned for a trial.

### DeveloperName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Required. The unique name of the object in the API. This name can contain only underscores and alphanumeric characters, must be unique in your organization, and has a limit of 80 characters. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. In managed packages, this field prevents naming conflicts on package installations. With this field, a developer can change the object’s name in a managed package and the changes are reflected in a subscriber’s organization.

### Language

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The two- to five-character code that represents the language and locale ISO. This code controls the language for labels displayed in an application.

### MasterLabel

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Label for this PermissionSetLicenseDefinition value. This display value is the internal label that does not get translated. Limit: 80 characters.

### NamespacePrefix

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The namespace prefix that is associated with this object. Each Developer Edition org that creates a managed package has a unique namespace prefix. Limit: 15 characters. You can refer to a component in a managed package by using the `namespacePrefix__componentName` notation.

The namespace prefix can have one of the following values.

- In Developer Edition orgs, `NamespacePrefix` is set to the namespace prefix of the org for all objects that support it, unless an object is in an installed managed package. In that case, the object has the namespace prefix of the installed managed package. This field’s value is the namespace prefix of the Developer Edition org of the package developer.
- In orgs that are not Developer Edition orgs, `NamespacePrefix` is set only for objects that are part of an installed managed package. All other objects have no namespace prefix.

### UserLicenseRestrictions

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** The user license categories that can be assigned the custom permission set license. If no user license categories are specified, all users can be assigned the license. Possible values include:

- `${communities}`
- `${communitiesLogin}`
- `${customerCommunities}`
- `${customerCommunitiesLogin}`
- `${internal}`
- `${partnerCommunity}`
- `${partnerCommunityLogin}`
- `${platform}`

## Usage

After the PermissionSetLicenseDefinition is created, it must be referenced in [LicenseDefinitonCustomPermission](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-licensedefinitioncustompermission.md).


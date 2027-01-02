---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b24473c98a97e8b20471934fbc4c2695d153d790fa38631bb42e6265c920e707
title: OmniTrackingGroup
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/omnistudio/tooling-objects/tooling-api-objects-omnitrackinggroup.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/tooling-api-objects-omnitrackinggroup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b3bab36c51d066eba99aea55d23c862693e5f6a46bb8675569ba6a4558701a3d
products:
  - Industry Solutions
---

# OmniTrackingGroup

Represents a group of FlexCard and OmniScript components that have their user interactions tracked together in OmniAnalytics. This object is available in API version 60.0 and later.

**note:** This object is part of Omnistudio Standard, not Omnistudio for Vlocity.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules

To use OmniAnalytics, you must have an Omnistudio license and enable OmniAnalytics in Setup.

## Fields

### Description

- **Type**: string
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: A description of the OmniTrackingGroup.

### DeveloperName

- **Type**: string
- **Properties**: Filter, Group, Sort
- **Description**: The unique name for the OmniTrackingGroup object. This name can contain only underscores and alphanumeric characters, and must be unique in your Salesforce org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. This field is automatically generated, but you can supply your own value if you create the record using the API.

  **note:** When creating large sets of data, always specify a unique `DeveloperName` for each record. If no `DeveloperName` is specified, performance may slow while Salesforce generates one for each record.

### EndDate

- **Type**: date
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The date when the OmniTrackingGroup becomes inactive.

### FullName

- **Type**: string
- **Properties**: Create, Group, Nillable
- **Description**: The full name of the associated OmniTrackingGroup in Metadata API. The full name can include a namespace prefix.

  Query this field only if the query result contains no more than one record. Otherwise, an error is returned. If more than one record exists, use multiple queries to retrieve the records. This limit protects performance.

### GroupType

- **Type**: picklist
- **Properties**: Filter, Group, Restricted picklist, Sort
- **Description**: Specifies whether this OmniTrackingGroup sends tracking data to a third-party Analytics system such as Google Analytics.
- **Possible values**:

  - `External`—Sends tracking data to a third-party Analytics system.
  - `Internal`—Doesn't send tracking data to a third-party Analytics system.

### IsActive

- **Type**: boolean
- **Properties**: Defaulted on create, Filter, Group, Sort
- **Description**: Indicates whether the OmniTrackingGroup is active (`true`) or not (`false`).
- **Default value**: `false`

### Language

- **Type**: picklist
- **Properties**: Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description**: The language of the OmniTrackingGroup.

### ManageableState

- **Type**: picklist
- **Properties**: Filter, Group, Nillable, Restricted picklist, Sort
- **Description**: Indicates the manageable state of the specified component that is contained in a package. This field is available in API version 69.0 and later.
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
- **Description**: Label for the OmniTrackingGroup.

### MaxAgeInDays

- **Type**: int
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The number of days to keep the group and its analytics data. Salesforce deletes the data after that period.

### Metadata

- **Type**: [OmniTrackingGroup](https://developer.salesforce.com/docs/industries/industries-common-dev/metadata-types/meta-omnitrackinggroup.md)
- **Properties**: Create, Nillable, Update
- **Description**: The OmniTrackingGroup's metadata.

  Query this field only if the query result contains no more than one record. Otherwise, an error is returned. If more than one record exists, use multiple queries to retrieve the records. This limit protects performance.

### NamespacePrefix

- **Type**: string
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The namespace prefix associated with this object. Each Developer Edition organization that creates a managed package has a unique namespace prefix. Limit: 15 characters. You can refer to a component in a managed package by using the `namespacePrefix__componentName` notation. The namespace prefix can have one of the following values. This field is available in API version 69.0 and later.

  - In Developer Edition organizations, the namespace prefix is set to the namespace prefix of the organization for all objects that support it. There is an exception if an object is in an installed managed package. In that case, the object has the namespace prefix of the installed managed package. This field’s value is the namespace prefix of the Developer Edition organization of the package developer.
  - In organizations that are not Developer Edition organizations, `NamespacePrefix` is only set for objects that are part of an installed managed package. There is no namespace prefix for all other objects.

### OmniExtTrackingDefId

- **Type**: reference
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The ID of the related OmniExtTrackingDef object. Required when `GroupType` is `External`.

  This field is a relationship field.

- **Relationship Name**: OmniExtTrackingDef
- **Refers To**: OmniExtTrackingDef

### OmniTrackingGroupKey

- **Type**: string
- **Properties**: Filter, Group, idLookup, Nillable, Sort
- **Description**: Salesforce generates this UUID to identify an OmniTrackingGroup record across orgs.

### StartDate

- **Type**: date
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The date when the OmniTrackingGroup becomes active.

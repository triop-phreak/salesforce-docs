---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 03501a0200570ff1b083a742c8ac569d03f5a231caade0b5fc28e569b0a5a68a
title: OmniTrackingGroup
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/omnistudio/standard-objects/sforce-api-objects-omnitrackinggroup.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-omnitrackinggroup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f89770ad394b99a7dbbebbee0b1dd54bd002713bb01c1cfc22dc88b320ff54df
products:
  - Industry Solutions
---

# OmniTrackingGroup

Represents a group of FlexCard and OmniScript components that have their user interactions tracked together in OmniAnalytics. This object is available in API version 60.0 and later.

**note:** This object is part of OmniStudio Standard, not OmniStudio for Vlocity.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules

Using OmniAnalytics requires having an OmniStudio license and enabling OmniAnalytics in Setup.

## Fields

### Description

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: A description of the OmniTrackingGroup.

### DeveloperName

- **Type**: string
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The unique name of the OmniTrackingGroup in the API. This name can contain only underscores and alphanumeric characters and must be unique in your organization. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. Limit: 80 characters.

  **note:** When creating large sets of data, always specify a unique `DeveloperName` for each record. If no `DeveloperName` is specified, performance may slow while Salesforce generates one for each record.

  **note:** Only users with View DeveloperName OR View Setup and Configuration permission can view, group, sort, and filter this field.

### EndDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The date when the OmniTrackingGroup became inactive.

### GroupType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: Specifies whether this OmniTrackingGroup sends tracking data to a third-party Analytics system such as Google Analytics.
- **Possible values**:

  - `External`—A third-party Analytics system is used.
  - `Internal`—No third-party Analytics system is used.

### IsActive

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Specifies whether the OmniTrackingGroup is active.
- **Default value**: `false`

### Language

- **Type**: picklist
- **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: The language for the OmniTrackingGroup.

### MasterLabel

- **Type**: string
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The unique master label of the OmniTrackingGroup. This internal label doesn’t get translated.

### MaxAgeInDays

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The maximum number of days the group and its analytics data is active beyond which the data is deleted.

### OmniExtTrackingDef

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The ID of the related OmniExtTrackingDef object. Required if `GroupType` is set to `External`.

  This field is a relationship field.

- **Relationship Name**: OmniExtTrackingDef
- **Relationship Type**: Lookup
- **Refers To**: OmniExtTrackingDef

### OmniTrackingGroupKey

- **Type**: string
- **Properties**: Filter, Group, idLookup, Nillable, Sort
- **Description**: A UUID generated internally by Salesforce to uniquely identify an OmniTrackingGroup record across all orgs.

### StartDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The date when the OmniTrackingGroup became active.

---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7fff257010967dd8a1d0cd1b328d52966cfd584ad967a2bb494f97617036ac85
title: OmniTrackingComponentDef
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/omnistudio/standard-objects/sforce-api-objects-omnitrackingcomponentdef.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-omnitrackingcomponentdef.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4d104e5b4d80e1a45a2d2dc67105670bab68fd71e3426c7efb08b0ec7410e454
products:
  - Industry Solutions
---

# OmniTrackingComponentDef

Represents a FlexCard or OmniScript that is a member of an OmniTrackingGroup, which tracks user interactions in OmniAnalytics. This object is available in API version 60.0 and later.

**note:** This object is part of OmniStudio Standard, not OmniStudio for Vlocity.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules

Using OmniAnalytics requires having an OmniStudio license and enabling OmniAnalytics in Setup.

## Fields

### ComponentType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: The type of component for which user interactions are tracked.
- **Possible values**:

  - `Flexcard`
  - `Omniscript`

### ComponentVersion

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The version of the FlexCard or OmniScript.

### DeveloperName

- **Type**: string
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The unique name of the OmniTrackingComponentDef in the API. This name can contain only underscores and alphanumeric characters and must be unique in your organization. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. Limit: 80 characters.

  **note:** When creating large sets of data, always specify a unique `DeveloperName` for each record. If no `DeveloperName` is specified, performance may slow while Salesforce generates one for each record.

  **note:** Only users with View DeveloperName OR View Setup and Configuration permission can view, group, sort, and filter this field.

### Language

- **Type**: picklist
- **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: The language for the OmniTrackingComponentDef.

### MasterLabel

- **Type**: string
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The unique master label of the OmniTrackingComponentDef. This internal label doesn’t get translated.

### OmniTrackingComponentDefKey

- **Type**: string
- **Properties**: Filter, Group, idLookup, Nillable, Sort
- **Description**: A UUID generated internally by Salesforce to uniquely identify an OmniTrackingComponentDef record across all orgs.

### OmniTrackingGroup

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The ID of the related OmniTrackingGroup object.

  This field is a relationship field.

- **Relationship Name**: OmniTrackingGroup
- **Relationship Type**: Lookup
- **Refers To**: OmniTrackingGroup

---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 51bb9b8ce37ceebf239e3c59c7315155302f5a86324c30af62029e725ce4a435
title: OmniExtTrackingDef
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/omnistudio/standard-objects/sforce-api-objects-omniexttrackingdef.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-omniexttrackingdef.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7f4bfb06169b00e629a7f57a0ec3927dabb3cc74e8a1ca76197a227527b90872
products:
  - Industry Solutions
---

# OmniExtTrackingDef

Represents a connection between an OmniTrackingGroup in OmniAnalytics and a third-party Analytics system such as Google Analytics. This object is available in API version 60.0 and later.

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
- **Description**: A description of the OmniExtTrackingDef.

### DeveloperName

- **Type**: string
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The unique name of the OmniExtTrackingDef in the API. This name can contain only underscores and alphanumeric characters and must be unique in your organization. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. Limit: 80 characters.

  **note:** When creating large sets of data, always specify a unique `DeveloperName` for each record. If no `DeveloperName` is specified, performance may slow while Salesforce generates one for each record.

  **note:** Only users with View DeveloperName OR View Setup and Configuration permission can view, group, sort, and filter this field.

### IsActive

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Specifies whether the OmniExtTrackingDef is active.
- **Default value**: `true`

### Language

- **Type**: picklist
- **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: The language for the OmniExtTrackingDef.

### MasterLabel

- **Type**: string
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The unique master label of the OmniExtTrackingDef. This internal label doesn’t get translated.

### OmniExtTrackingDefKey

- **Type**: string
- **Properties**: Filter, Group, idLookup, Nillable, Sort
- **Description**: A UUID generated internally by Salesforce to uniquely identify an OmniExtTrackingDef record across all orgs.

### TrackingFrameworkInformation

- **Type**: textarea
- **Properties**: Create, Update
- **Description**: JSON data containing information about an external service, such as the API call and input parameter names.

### TrackingServiceProvider

- **Type**: picklist
- **Properties**: Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: The third-party Analytics system to which user interaction data is sent.
- **Default value**: `Google`
- **Possible values**:

  - `Google`

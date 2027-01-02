---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 772ba443daea30e4a8d4c2591d8249990c4f9db50b0005f4f215f8955b46caf0
title: BiodiversitySummary
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/standard-objects/sforce-api-objects-biodiversitysummary.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-biodiversitysummary.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bb093e66b3bfa5bfbe1e95ead2325e8322e9c769f39ea7d796dc3678475d7c64
products:
  - Net Zero
---

# BiodiversitySummary

Represents the biodiversity information that a company discloses as part of ESRS E4 - Biodiversity and ecosystems. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Description

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The description of the company's biodiversity information disclosed as part of ESRS E1 - Climate change.

### DisclsReportingPeriodId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: This field is a relationship field.
-   **Relationship Name**: DisclsReportingPeriod
-   **Refers To**: DisclsReportingPeriod

### E4AntcpFinclEffMaterialRisks

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The anticipated financial effects due to material risks and opportunities from biodiversity and ecosystem-related impacts and dependencies.

### E4AreaCvInvasiveAlienSpecies

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The area covered by invasive alien species.

### E4DirIdirCostsBiodiversityOfst

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The financing effects or direct and indirect costs of biodiversity offsets in monetary terms.

### E4NatureOrientedAreaOffSite

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The total nature-oriented area off site.

### E4NatureOrientedAreaOnSite

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The total nature-oriented area on site.

### E4NbrSiteOwnLsdMngBiodiversity

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The area of sites owned, leased, or managed in or near biodiversity-sensitive areas or key biodiversity areas that the company is negatively affecting.

### E4NbrSiteOwnLsdMngPrtcAreas

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The number of sites owned, leased, or managed in or near biodiversity-sensitive areas or key biodiversity areas that the company is negatively affecting.

### E4NumberInvasiveAlienSpecies

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The number of invasive alien species.

### E4TotalSealedArea

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The total sealed area.

### E4TotalUseLand

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The total use of land.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record. If this value is null, this record might only have been referenced (LastReferencedDate) and not viewed.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the record.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The ID of the user who owns this record. This field is a polymorphic relationship field.
-   **Relationship Name**: Owner
-   **Refers To**: Group, User

### SubsidiaryAccountId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The account that's identified as a subsidiary company. This field is a relationship field.
-   **Relationship Name**: SubsidiaryAccount
-   **Refers To**: Account

## Usage

Reserved for future usage information.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [BiodiversitySummaryChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm)

    - : Change events are available for the object.

- [BiodiversitySummaryFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [BiodiversitySummaryHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.



- [BiodiversitySummaryShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

    - : Sharing is available for the object.


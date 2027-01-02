---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e54c60ef57dfb2a848bfcfa3424ceb5310a67c91a74ddafc966980b72460fa4a
title: OrgIncidentSummary
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/standard-objects/sforce-api-objects-orgincidentsummary.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-orgincidentsummary.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 926cb477fecd95b4ae6230905a7414f2945122b46d19d8d399cdf67bac3a52d4
products:
  - Net Zero
---

# OrgIncidentSummary

Represents statistics according to various categories of incidents in an organization, such as non-compliance with laws, corruptions, health and safety, discrimination, marketing and labeling, and customer privacy. This object is available in API version 57.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Category

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Specifies the category of the incident.
-   **Possible values**:

    -   `Corruption - Business Partners Contracts Terminated`
    -   `Corruption - Confirmed`
    -   `Corruption - Employees Dismissed or Disciplined`
    -   `Customer Privacy`
    -   `Discrimination Incidents and Corrective Actions`
    -   `Non-compliance - Customer Health and Safety`
    -   `Non-compliance - Laws and Regulations`
    -   `Non-compliance - Marketing Communications`
    -   `Non-compliance - Marketing and Labeling`
    -   `Violation of Indigenous People Rights`
    -   `Violation of Anti-Corruption and Anti-Bribery Laws`
    -   `Violation of Human Rights`
    -   `Work-related Illness`
    -   `Work-related Injuries`

### CorrectiveActionType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the type of corrective action that can be taken to resolve the incident.
-   **Possible values**:

    -   `Contract Termination or Non-renewal`
    -   `Employee Discipline`
    -   `Employee Dismissal`
    -   `Conviction`

### Description

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The description of the incident statistics.

### DisclsReportingPeriodId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The reporting period for which the incident statistics are generated. This field is a relationship field.
-   **Relationship Name**: DisclsReportingPeriod
-   **Relationship Type**: Lookup
-   **Refers To**: DisclsReportingPeriod

### FineAmount

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The amount of fine that's paid as a penalty for the incident.

### HazardType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the type of hazard caused by the incident.

### HoursWorked

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The number of hours worked for the organization.

### IncidentCount

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The number of incidents based on a combination of category, incident type, incident subtype, and hazard type.

### IncidentSubtype

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the subtype of the incident.
-   **Possible values**:

    -   `Data Breach`
    -   `Data Loss`
    -   `Laws and Regulations`
    -   `Marketing`
    -   `Product and Services Information and Labels`
    -   `Theft`
    -   `Voluntary Code`
    -   Non Respect of UN Guiding Principles and OECD Guidelines for Multinational Enterprises
    -   Other Workers
    -   Filed to National Contact Points
    -   Own Workforce
    -   Own Workers

### IncidentType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the type of the incident.
-   **Possible values**:

    -   `Corruption`
    -   `Complaint`
    -   `Fatality`
    -   `Accident`
    -   `Incident`
    -   `Human Rights Violation`

### IsWorkRelated

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the incident is work-related (`true`) or not (`false`).
-   **Default value**: `false`

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record. If this value is null, this record might only have been referenced (LastReferencedDate) and not viewed.

### LostHours

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The number of hours lost to injuries and fatalities from work-related accidents and ill health.

### MonetaryLoss

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The total amount of monetary loss for an incident category.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: Name of the record.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The ID of the user who owns this record. This field is a polymorphic relationship field.
-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

### PenaltyType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the type of penalty that's applicable for the incident.
-   **Possible values**:

    -   `Monetary Fine`
    -   `Non-Monetary Sanction`

### SubsidiaryAccountId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The account that's identified as a subsidiary company. This field is a relationship field.
-   **Relationship Name**: SubsidiaryAccount
-   **Relationship Type**: Lookup
-   **Refers To**: Account

### WorkingDaysReportingPeriod

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The working days in the reporting period for the organization. Use this value to calculate the total hours worked by the organization's workforce.

### WorkingHoursDay

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The average daily working hours for employees. Use this value to calculate the total hours worked by the organization's workforce.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [OrgIncidentSummaryChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm) (API Version 63.0)

    - : Change events are available for the object.

- [OrgIncidentSummaryFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [OrgIncidentSummaryHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.



- [OrgIncidentSummaryShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

    - : Sharing is available for the object.


---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8e5811b65d3f498609c0f752cd63c92fa80bd777722c006e40de733ebca1f02d
title: HousingAssessment__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/hc-sforce-api-objects-housingassessment__c.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-sforce-api-objects-housingassessment__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 71ee94c7b77c852b18200eb5b8f0a4dc59400f65dc29b4c13704e4ff17275949
products:
  - Health
---

# HousingAssessment__c

Represents the settings for assessing the living situation of individuals. This object is available in API version 49.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### Account__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Lookup to the account object.

### AssessmentDate__c

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Date when the housing assessment took place.

### CanPrepareFoodSafely__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the person can prepare food.

### CanQuarantine__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the person can quarantine effectively.

### Dwelling__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Indicated the type of residence for the person.
-   **Possible values**:

    -   `Apartment`
    -   `Board and Care or Assisted Living Facility`
    -   `Hotel or Motel`
    -   `House`
    -   `Long-Term Care Facility`
    -   `Multi-Family Dwelling`
    -   `Nursing Home`
    -   `Recreational Vehicle or Mobile Home`
    -   `Skilled Nursing Facility`

### HasPrivateBathroom__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the person has access to a private bathroom.

### IsHomeless__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the person has a place to live in.

### Name

-   **Type**: string
-   **Properties**: Create, Defaulted on create, Filter, Group, idLookup, Nillable, Sort, Update
-   **Description**: The name of the housing assessment.

### QuarantineEndDate__c

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The end date of the quarantine period.

### QuarantineLocation__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The name of the location where the person must quarantine.

### QuarantineStartDate__c

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The start date of the quarantine period.


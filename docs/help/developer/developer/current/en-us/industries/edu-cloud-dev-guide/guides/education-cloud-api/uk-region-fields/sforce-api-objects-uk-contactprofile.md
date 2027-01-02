---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9ece53ade7dfa57281f42d7866d6dd6cd10717f0329d282ad6f0cf11c8633262
title: ContactProfile
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/uk-region-fields/sforce-api-objects-uk-contactprofile.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-uk-contactprofile.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ecde0491db434c27480662c2d2f10a486c28a53a7d36f62fc39061911be79717
products:
  - Education
---

# ContactProfile

Represents information about an individual, such as their ethnicity, citizenship, birth place, race, and so on. This object is available in API version 57.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

These fields are available only if United Kingdom Compliance and Configuration is turned on.

## Fields

### AccommodationType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The individual's accommodation type during an academic interval.
-   **Possible values**:

    -   `01`—01 - Provider maintained property
    -   `02`—02 - Parental/guardian home
    -   `04`—04 - Own residence
    -   `05`—05 - Other rented accommodation
    -   `06`—06 - Private-sector halls
    -   `07`—07 - Other
    -   `08`—08 - Not available

### ApplicationIdentifier

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ID assigned to an individual's application by the application system.

### CarerStatus

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the carer status of the individual. A carer is a person who has caring responsibilities for another person.
-   **Possible values**:

    -   `01`—01 - Not a carer
    -   `02`—02 - Carer
    -   `98`—98 - Prefer not to say
    -   `99`—99 - Not available

### DependentsStatus

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the dependents status of the individual. An individual can have dependents such as children or other individuals that they are responsible for.
-   **Possible values**:

    -   `01`—01 - Young people/children
    -   `02`—02 - Other relatives/friends
    -   `03`—03 - No dependants
    -   `04`—04 - Both young people/children and relatives/friends
    -   `98`—98 - Prefer not to say
    -   `99`—99 - Not available

### LearnerFinclSupportNum

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The numerical identifier assigned to the individual by govenment finance authorities.

### LearnerGovernmentIdentifier

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The government-assigned ID for the individual. The ID remains the same each year and across academic engagements.

### OccpClassification2010

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the occupational classification of the applicant or the applicant's parent or guardian using the Standard Occupational Classification (SOC) 2010 framework.

### OccpClassification2020

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the occupational classification of the applicant or the applicant's parent or guardian using the Standard Occupational Classification (SOC) 2020 framework.

### ParentalEducationLevel

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the highest level of education obtained by the parents or guardians of the applicant.
-   **Possible values**:

    -   `01`—01 - Yes
    -   `02`—02 - No
    -   `03`—03 - No response given
    -   `97`—97 - Not known
    -   `98`—98 - Prefer not to say
    -   `99`—99 - Not available

### Religion

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the religion of the individual.

### SocioeconomicClassification

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the socioeconomic classification of the applicant using a nationally defined classification system.
-   **Possible values**:

    -   `01`—01 - Higher managerial & professional occupations
    -   `02`—02 - Lower managerial & professional occupations
    -   `03`—03 - Intermediate occupation
    -   `04`—04 - Small employers & own account workers
    -   `05`—05 - Lower supervisory & technical occupations
    -   `06`—06 - Semi-routine occupations
    -   `07`—07 - Routine occupations
    -   `08`—08 - Never worked & long-term unemployed
    -   `09`—09 - Not classified


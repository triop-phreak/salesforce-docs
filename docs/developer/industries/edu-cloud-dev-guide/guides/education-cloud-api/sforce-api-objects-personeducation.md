---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cd2c73b623fc7355e07eb1374ff7c8a055fe559a57dabcc7e03ea6102122c4b8
title: PersonEducation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/sforce-api-objects-personeducation.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-personeducation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7a993d4eff52f8e32177424f827df1c70bd8465875a2344bd38899fa45a773f0
products:
  - Education
---

# PersonEducation

Represents information about the academic standing of an applicant. This object is available in API version 57.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AccountId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The Account associated with the Person Education.

    This field is a relationship field.

-   **Relationship Name**: Account
-   **Relationship Type**: Lookup
-   **Refers To**: Account

### ClassRank

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The measure of the applicant's academic performance compared to the other students in their class. This rank is based on the class rank reporting format that's followed by the institute, such as a number or percentage.

### ClassRankReportingFormat

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the class rank reporting format followed by the institution to report the applicant's performance.
-   **Possible values**:

    -   `Decile`
    -   `Exact`
    -   `None`
    -   `Quartile`
    -   `Quintile`

### ClassRankWeightingType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the GPA weighting type that’s used to calculate the applicant’s class rank.
-   **Possible values**:

    -   `Unweighted`
    -   `Weighted`

### Comment

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Comments on the applicant’s education details.

### CumulativeGpa

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The grade point average of all the grades earned by an applicant in all the semesters or terms.

### EducationLevel

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Sort, Update
-   **Description**: Level of education achieved.
-   **Default value**: `Fellowship`
-   **Possible values**:

    -   `Graduate`
    -   `High School`
    -   `No Formal Education`
    -   `Post Graduate`

### EndDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The end date of the individual’s education.

### GpaScale

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The scale used when calculating the applicant's grade point average.

### GpaWeightingType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the type of weightage given to the applicant's grades when calculating their grade point average.
-   **Possible values**:

    -   `Unweighted`
    -   `Weighted`

### GraduationClassSize

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The number of students who graduated from the same school, in the same academic year, as the applicant.

### InstitutionAccountId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The institution associated with the applicant’s education.

    This field is a relationship field.

-   **Relationship Name**: Individual
-   **Relationship Type**: Lookup
-   **Refers To**: Individual

### IsActive

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the record is active.
-   **Default value**: `false`

For more information, see [PersonEducation in Public Sector Solutions](https://developer.salesforce.com/docs/atlas.en-us.psc_api.meta/psc_api/sforce_api_objects_personeducation.htm).


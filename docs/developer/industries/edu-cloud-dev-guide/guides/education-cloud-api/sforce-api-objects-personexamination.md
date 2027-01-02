---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6bf319badee57b3649f519c920b43e07cd8bbbd526191f297e22180b6c96c2a2
title: PersonExamination
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/sforce-api-objects-personexamination.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-personexamination.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f6357ac2a37fc65418d72a792f7681be343c1a6d824e2bee18e6f4371e62d2ce
products:
  - Education
---

# PersonExamination

Represents the examinations taken by a person. This object is available in API version 57.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AccountId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The Account associated with the Person Examination.

    This field is a relationship field.

-   **Relationship Name**: Account
-   **Relationship Type**: Lookup
-   **Refers To**: Account

### ContactId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: ID of the contact related to this record.

    This field is a relationship field.

-   **Relationship Name**: Contact
-   **Relationship Type**: Lookup
-   **Refers To**: Contact

### EffectiveFrom

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Date from which the examination is effective from.

### EffectiveTo

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Date till which the examination is effective.

### ExaminationDate

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Date the examination was taken.

### ExaminationId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: ID of the examination.

    This field is a relationship field.

-   **Relationship Name**: Examination
-   **Relationship Type**: Lookup
-   **Refers To**: Examination

### InstitutionName

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Name of the institution offering the examination.
-   **Possible values**:

    -   `Abitur`
    -   `Apolytirion`
    -   `Baccalauréat (BAC)`
    -   `Cambridge Internation Education Pre-University (CIE Pre-U)`
    -   `Caribbean Advanced Proficiency Exam II (CAPE)`
    -   `Center Shiken or Kyotsu Tests`
    -   `Chinese National Entrance Examination (Gao Kao) or Joint Entrance Examination (JEE)`
    -   `College Scholastic Ability Test (CSAT)`
    -   `Concurso Nacional de Acesso ao Ensino Superior (CNA)`
    -   `Emerites Standardized Test (EmSAT)`
    -   `Ethiopian School Leaving Certificate Exams (ESLCE) or Ethiopian Higher Education Entrance`
    -   `European Baccalaureate`
    -   `GCE-Advanced Level Examinations (GCE-A Levels)`
    -   `Higher / Level 6`
    -   `Higher Secondary Certificate (HSC)`
    -   `Higher Secondary Education Board Examination (HSEBE) or School Leaving Certificate (SLC)`
    -   `Higher Secondary School Certificate (HSSC)`
    -   `Indian Certificate of Secondary Education - Class X (ICSE)`
    -   `Indian School Certificate - Class XII (ISC)`
    -   `Irish Leaving Certificate`
    -   `Kenya Certificate of Secondary Education (KCSE)`
    -   `Matriculation and Secondary Education Certificate (MATSEC)`
    -   `Matura (Maturita)`
    -   `Other`
    -   `Prueba de Selección Universitaria (PSU)`
    -   `Sijil Tinggi Persekolahan Malaysia (STPM)`
    -   `Te'udat Bagrut`
    -   `Tertiary Entrance Rank (TER) or Universities Admission Index (UAI)`
    -   `Thanaweya Amma`
    -   `Western African Senior School Certificate Examination (WASSCE)`

### IsLocked

-   **Type**: boolean
-   **Properties**: Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the record is locked (true) or not (false).
-   **Default value**: `false`

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record, a record related to this record, or a list view.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, the user might have only accessed this record or list view (`LastReferencedDate`) but not viewed it.

### MayEdit

-   **Type**: boolean
-   **Properties**: Defaulted on create, Filter, Group, Sort
-   **Description**: Indicates whether the record can be edited (true) or not (false).
-   **Default value**: `false`

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name for this record.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: ID of the owner of this record.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

### ParentPersonExaminationId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The parent Person Examination associated with this examination.

    This field is a relationship field.

-   **Relationship Name**: ParentPersonExamination
-   **Relationship Type**: Lookup
-   **Refers To**: PersonExamination

### Result

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Result of the examination.
-   **Possible values**:

    -   `Fail`
    -   `Pass`

### Score

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Score secured in the examination.

### ScoreType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Nillable, Sort, Update
-   **Description**: Specifies the type of examination score.
-   **Possible values**:

    -   `Actual`
    -   `Predicted`

### SubjectName

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Nillable, Sort, Update
-   **Description**: Specifies the academic subject associated with the examination.
-   **Possible values**:

    -   `English`
    -   `Mathematics`
    -   `Reading`
    -   `Reading and Writing`
    -   `Science`
    -   `Writing`
    -   `Composite`

### VerificationDateTime

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Date and time the examination details were verified.

### VerificationStatus

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Status of the examination details verification.
-   **Possible values**:

    -   `Accepted`
    -   `Rejected`
    -   `Verified`
    -   `Waived`

For more information, see [PersonExamination in Public Sector Solutions](https://developer.salesforce.com/docs/atlas.en-us.psc_api.meta/psc_api/sforce_api_objects_personexamination.htm).


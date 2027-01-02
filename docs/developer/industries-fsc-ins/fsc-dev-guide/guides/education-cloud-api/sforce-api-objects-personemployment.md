---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f1cfc78bf5e434736d0f0ccff0345df2492507183003703107736e0101e865f7
title: PersonEmployment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/education-cloud-api/sforce-api-objects-personemployment.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-personemployment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a87259a66a149761e11491a8f20a891f5ba44a68caa9010da328a0a5c2f04c6e
products:
  - Financial Services
---

# PersonEmployment

Represents information about a person’s employment. This object is available in API version 57.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AccountId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The Account associated with the Person Employment.

    This field is a relationship field.

-   **Relationship Name**: Account
-   **Relationship Type**: Lookup
-   **Refers To**: Account

### AnnualIncome

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The annual income of the person.

### EmployerAddress

-   **Type**: address
-   **Properties**: Filter, Nillable
-   **Description**: The complete address of the employer.

### EmployerCity

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The city where the employer is located.

### EmployerCountry

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The country where the employer is located.

### EmployerGeocodeAccuracy

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The level of accuracy of a location’s geographical coordinates compared with its physical address. A geocoding service typically provides this value based on the address’s latitude and longitude coordinates.
-   **Possible values**:

    -   `Address`
    -   `Block`
    -   `City`
    -   `County`
    -   `ExtendedZip`
    -   `NearAddress`
    -   `Neighborhood`
    -   `State`
    -   `Street`
    -   `Unknown`
    -   `Zip`

### EmployerLatitude

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Used with Longitude to specify the precise geolocation of the address. Acceptable values are numbers between –90 and 90 with up to 15 decimal places.

### EmployerLongitude

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Used with Latitude to specify the precise geolocation of the address. Acceptable values are numbers between –180 and 180 with up to 15 decimal places.

### EmployerPhone

-   **Type**: phone
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Employer's phone number.

### EmployerPostalCode

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The postal code of the employer’s address.

### EmployerState

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The state of the employer’s address.

### EmployerStreet

-   **Type**: textarea
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The street address of the employer.

### EmployerTaxAccountNumber

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The Tax Deduction and Collection Account Number (TAN) of the employer.

    Available in API version 61.0 and later with Financial Services Cloud.


### EmploymentIndustry

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the employment industry.

### EmploymentSite

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the site of employment.
-   **Possible values**:

    -   `Hybrid`
    -   `Onsite`—On-site
    -   `Remote`

### EmploymentStatus

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the employment status with the employer.
-   **Possible values**:

    -   `Home Maker`
    -   `Employed`
    -   `Retired`
    -   `Self-Employed`
    -   `Student`
    -   `Unemployed`
    -   `Unemployed with Income`
    -   `Unemployed without Income`

### EmploymentType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the employment type for the party.

    Possible values are:

    API version 61.0 and later with Financial Services Cloud:

    -   `Contract`
    -   `Full-Time`
    -   `Part-Time`
    -   `Salaried`
    -   `Self-Employed`
    -   `Temporary`

### EndDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The last date of employment at this job.

### HourlyWage

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The hourly wage for the party.

    Available in API version 61.0 and later with Financial Services Cloud.


### IsCurrentEmployment

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the person employment added is the current employer of the customer.

    Available in API version 61.0 and later with Financial Services Cloud.

-   **Default value**: `false`

### IsFlagged

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the employment-related information requires additional scrutiny.

    Available in API version 61.0 and later with Financial Services Cloud.

-   **Default value**: `false`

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
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name for this record.

### Occupation

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the person’s occupation.
-   **Possible values**:

    -   `Actor or Entertainer`
    -   `Architect or Urban Planner`
    -   `Architecture and Engineering`
    -   `Artist`
    -   `Arts, Design, Entertainment, Sports, and Media`
    -   `Business (Clerical)`
    -   `Business Executive (Management, Administrator)`
    -   `Business Owner or Proprietor`
    -   `Business Salesperson or Buyer`
    -   `Building and Grounds Cleaning/Maintenance`
    -   `Clergy (Minister, Priest)`
    -   `Clergy (Other Religious)`
    -   `Clinical Psychologist`
    -   `College Administrator or Staff`
    -   `College Teacher`
    -   `Community and Social Service`
    -   `Computer Programmer or Analyst`
    -   `Computer and Mathematical`
    -   `Conservationist or Forester`
    -   `Construction and Extraction`
    -   `Dentist (Including Orthodontist)`
    -   `Dietitian or Nutritionist`
    -   `Education, Training, and Library`
    -   `Engineer`
    -   `Farmer or Rancher`
    -   `Farming, Fishing, and Forestry`
    -   `Food Preparation and Serving`
    -   `Foreign Service Worker (Including Diplomat)`
    -   `Healthcare Practitioners and Technical`
    -   `Healthcare Support`
    -   `Homemaker (Full-Time)`
    -   `Interior Decorator (Including Designer)`
    -   `Installation, Maintenance, and Repair`
    -   `Lab Technician or Hygienist`
    -   `Laborer`
    -   `Law Enforcement Officer`
    -   `Lawyer (Attorney) or Judge`
    -   `Legal`
    -   `Life, Physical, and Social Science`
    -   `Management`
    -   `Military Service (Career)`
    -   `Musician (Performer, Composer)`
    -   `Nurse`
    -   `Office Admin`
    -   `Optometrist`
    -   `Other`
    -   `Personal Care and Service`
    -   `Pharmacist`
    -   `Physician`
    -   `Policymaker or Government`
    -   `Protective Service`
    -   `Production`
    -   `Sales`
    -   `School Counselor`
    -   `School Principal or Superintendent`
    -   `Scientific Researcher`
    -   `Skilled Trades`
    -   `Social, Welfare, or Recreation Worker`
    -   `Teacher or Administrator (Elementary)`
    -   `Teacher or Administrator (Secondary)`
    -   `Therapist (Physical, Occupational, Speech)`
    -   `Transportation and Material Moving`
    -   `Veterinarian`
    -   `Writer or Journalist`

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The user who owns this record.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

### Position

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The last position of the person at this job.

### RelatedPersonId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The person associated with the employment.

    This field is a polymorphic relationship field.

-   **Relationship Name**: RelatedPerson
-   **Relationship Type**: Lookup
-   **Refers To**: Account, Contact

### StartDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The start date of employment at this job.

### VerificationDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date when the person employment was verified.

    Available in API version 61.0 and later with Financial Services Cloud.


### VerificationStatus

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the status of the employment verification done for the party profile.

    Available in API version 61.0 and later with Financial Services Cloud.


### WeeklyHourCount

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The number of hours per week that the party works for the employer.

    Available in API version 61.0 and later with Financial Services Cloud.


### WorkerType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the worker type for the party that's employed.
-   **Possible values**:

    -   `Hourly`
    -   `Salaried`

For more information, see [PersonEmployment in Public Sector Solutions](https://developer.salesforce.com/docs/atlas.en-us.psc_api.meta/psc_api/sforce_psc_api_objects_personemployment.htm).


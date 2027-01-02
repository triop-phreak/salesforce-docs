---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c959d1c1d7b302ebc9989c5db85f26c2259ecba29999980d322b8685c659e4f8
title: FinServ_Employment__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-employment.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-employment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c3fe4f90fd2c080965c011c65e48fc965e49c88da936a329d811f17a27624944
products:
  - Financial Services
---

# FinServ_Employment__c

Represents information about an individual’s employment history.

## Supported Calls

create(), delete(), describeLayout(), getDeleted(), getUpdated(), query(), retrieve(), undelete(), update(), upsert()

## Fields

### AnnualIncome__c

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Gross annual income as reported on the most recent tax return.

### Contact__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The individual’s contact record.

### EmployerAddress__c

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: Address of the individual’s employer.

### EmployerPhoneNumber__c

-   **Type**: phone
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Phone number of the employer.

### EmploymentStatus__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Nillable, Sort, Update
-   **Description**: Employment status. Valid values:

    -   Employed
    -   Self-Employed
    -   Homemaker
    -   Retired
    -   Student
    -   Unemployed with Income
    -   Unemployed Without Income

### EndDate__c

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: End date at former employer.

### LengthOfEmployment__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Length of employment in years (to two decimal places).

### Occupation__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Nillable, Sort, Update
-   **Description**: Job category. Valid values:

    -   Architecture and Engineering
    -   Arts, Design, Entertainment, Sports, and Media
    -   Building and Grounds Cleaning or Maintenance
    -   Community and Social Service
    -   Computer and Mathematical
    -   Construction and Extraction
    -   Education, Training, and Library
    -   Farming, Fishing, and Forestry
    -   Food Preparation and Serving
    -   Healthcare Practitioners and Technical
    -   Healthcare Support
    -   Installation, Maintenance, and Repair
    -   Legal
    -   Life, Physical, and Social Science
    -   Management
    -   Office Admin
    -   Other
    -   Personal Care and Service
    -   Production
    -   Protective Service
    -   Sales
    -   Transportation and Material Moving

### Position__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Job title.

### SourceSystemId__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
-   **Description**: ID that uniquely identifies the individual in an external data source.

### StartDate__c

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Date the individual began working for current employer.


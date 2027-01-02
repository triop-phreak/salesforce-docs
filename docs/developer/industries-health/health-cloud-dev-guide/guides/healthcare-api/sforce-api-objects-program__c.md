---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7b27f788d7553cd0af7c2f3a3e3c1b842be91f9609df8d805dd1e71dfd6d0249
title: EhrProgram__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-program__c.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-program__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 01bcafe1e1e522e53ae0111eda50b82f8f217a546059c14cf96b5711021f8d52
products:
  - Health
---

# EhrProgram__c

Represents information about the program that the company is participating in. Programs include Medicare Chronic Care Management (CCM), Medicare accountable care organizations Hierarchical Condition Category (HCC) risk scoring, among others.

## Supported Calls

create(), delete(), describeLayout(), getDeleted(), getUpdated(), query(), retrieve(), search(), undelete(), update(), upsert()

## Fields

### EndDate__c

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date when the program ends.

### IsActive__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the program is active.

### Rate__c

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The reimbursement rate for the measurement period of a patient’s program.

### ReportName__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Name of the Wave report that uses this information.

### StartDate__c

-   **Type**: date
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The date when the program begins.

### Target__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Target time to be spent with the patient for the measurement period.

### TimeSpan__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The measurement period for the program. Picklist values: Annually, Monthly, Quarterly, and Weekly.

### UnitOfMeasure__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Unit of measurement for the time spent with the patient during the measurement period defined in the Target field. Picklist values: Minutes and Seconds.

### UserRoleField__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Types of users that qualify for evaluation during a time period, if applicable.

## Usage

Use this object to manage information about the programs that a company is participating in.


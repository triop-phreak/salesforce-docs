---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ef500d180dcbbed53b395f388fd68d462d77951d629fb76396bb698112f3460b
title: FinServ_Education__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-education.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-education.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 31722cb1606527fbdd77604824d4daaf82153307a88807fe082b78c64c45afd1
products:
  - Financial Services
---

# FinServ_Education__c

Represents an individual’s educational background.

## Supported Calls

create(), delete(), describeLayout(), getDeleted(), getUpdated(), query(), retrieve(), undelete(), update(), upsert()

## Fields

### Contact__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The individual’s contact record.

### EducationLevel__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Level of education. Valid values:

    -   Declined to Comment
    -   Graduate
    -   High School
    -   Post Graduate

### GraduationDate__c

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Date of graduation from the corresponding education level.

### Institution__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Name of the educational institution that awarded the degree.

### SourceSystemId__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
-   **Description**: ID that uniquely identifies the individual in an external data source.


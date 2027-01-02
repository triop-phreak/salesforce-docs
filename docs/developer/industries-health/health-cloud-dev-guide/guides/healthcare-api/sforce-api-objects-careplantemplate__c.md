---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b0249e8bacdee0fb106adcf1042ef06ca8784df9912b027c42ca34db7e4cee35
title: CarePlanTemplate__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-careplantemplate__c.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-careplantemplate__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 960f74b883c9937d2ff21d27eba29ed44ea6fc0874075af3d2f04a1903bbc533
products:
  - Health
---

# CarePlanTemplate__c

Represents the template used to create a care plan including the problems, goals, and tasks that care coordinators use to manage and mitigate a medical condition.

## Supported Calls

create(), delete(), describeLayout(), getDeleted(), getUpdated(), query(), retrieve(), undelete(), update(), upsert()

## Fields

### Active__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create Filter, Group, Sort, Update
-   **Description**: Indicates whether the record is active or not.

### Category__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Restricted picklist, Update
-   **Description**: The category of treatment a care plan template belongs to. Possible values:

    -   Disease Management
    -   Endocrinology and Metabolism
    -   Home Health
    -   Wellness

### ClonedFrom__c

-   **Type**: reference
-   **Properties**: Create, Filter, Nillable, Group, Sort, Update
-   **Description**: Indicates where this template was cloned or copied from.

### Description__c

-   **Type**: textarea
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: A description of the template.

## Usage

Use this object to manage patient care templates.


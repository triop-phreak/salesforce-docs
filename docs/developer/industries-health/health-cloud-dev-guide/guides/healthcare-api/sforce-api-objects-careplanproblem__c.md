---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bb17524cefb4edf1bf0bd17736d879005f4d65d956006fbef2931bef43df189d
title: CarePlanProblem__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-careplanproblem__c.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-careplanproblem__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9e78109f9f52357ae8678c5c61a8b55d7fc7f50b92788a55ce9378f2c7a4053f
products:
  - Health
---

# CarePlanProblem\_\_c

Represents the conditions, problems, concerns, diagnoses, and so on, that this plan manages and mitigates.

## Supported Calls

create(), delete(), describeLayout(), describeSObjects(), getDeleted(), getUpdated(), query(), retrieve(), search(), undelete(), update(), upsert()

## Fields

### CarePlanTemplate\_\_c

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The care plan template associated with the problem.

### CarePlan\_\_c

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: How one or more practitioners intend to deliver care for a particular patient for a period of time, possibly limited to care for a specific condition or set of conditions.

### Description\_\_c

- **Type**: textarea
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: A description of the care plan problem.

### LastActivityDate

- **Type**: date
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: Whichever of the following is the most recent:

  - Due date of the most recent event logged against the record
  - Due date of the most recently closed task associated with the record

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp for when the current user last viewed this record. If this value is null, it's possible that this record was referenced (LastReferencedDate) and not viewed.

### Name

- **Type**: string
- **Properties**: Create, Defaulted on create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description**: The name of the care plan problem. Limit: 255 characters.

### Priority\_\_\_c

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The priority of the care plan problem. Picklist values: Low, Medium, and High.

### SortOrder\_\_\_c

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The order in which the problem appears among other problems associated with the care plan.

### Category\_\_c

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Restricted picklist, Update
- **Description**: The category of ailments a care plan problem belongs to. Possible values:

  - Cognition
  - Pain Monitoring or Management
  - Respiratory Impairment

## Usage

Developers can use an integration to build CarePlanProblem**c from data in EhrCarePlanConcern**c. Not required.

**See Also**

- [CarePlanGoal\_\_c](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-careplangoal__c.md)

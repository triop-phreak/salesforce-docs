---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b55c3a433345cb30ca99e20f270761cf0daa6275ac7b794394a0d78233e791ba
title: CarePlanGoal__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-careplangoal__c.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-careplangoal__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b640075891a44697124aea3025805cb2a27def9c97848fdd7f0c527a4b836166
products:
  - Health
---

# CarePlanGoal\_\_c

Represents the intended objectives of carrying out a care plan.

## Supported Calls

create(), delete(),describeLayout(), describeSObjects(), getDeleted(), getUpdated(), query(), retrieve(), search(), undelete(), update(), upsert()

## Fields

### CarePlan\_\_c

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: How one or more practitioners intend to deliver care for a particular patient for a time period. Can be limited to care for a specific condition or set of conditions.

### CarePlanProblem\_\_c

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The health problem that this goal addresses.

### Description\_\_c

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: A long text description of the care plan.

### LastActivityDate

- **Type**: date
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: Whichever of the following is the most recent:

  - Due date of the most recent event logged against the record.
  - Due date of the most recently closed task associated with the record.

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
- **Description**: The name of the care plan goal. Limit: 255 characters.

### PercentBar\_\_\_c

- **Type**: string
- **Properties**: Filter, Nillable, Sort
- **Description**: Percent completed.

### Priority\_\_\_c

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The priority of the care plan goal. Picklist values: Low, Medium, and High.

### Progress\_\_\_c

- **Type**: percent
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: Progress toward achieving the care plan goal.

### SortOrder\_\_\_c

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The order in which the goal appears among other goals associated with a problem.

### Category\_\_c

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Restricted picklist, Update
- **Description**: The category of wellness targets a care plan goal belongs to. Possible values:

  - Cognition Improvement
  - Muscle Strength Improvement
  - Weight Management

## Usage

Developers can use an integration to build CarePlanGoal**c from data in EhrCarePlanGoal**c. Not required.

**See Also**

- [CarePlanProblem\_\_c](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-careplanproblem__c.md)

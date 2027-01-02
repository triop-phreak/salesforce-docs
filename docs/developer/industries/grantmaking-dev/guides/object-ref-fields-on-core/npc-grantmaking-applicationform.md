---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6005913655fda521bf86edc4d6bc877cc8c11eb4f4e74a2e88390d3ca9735c2c
title: ApplicationForm
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/grantmaking-dev/guides/object-ref-fields-on-core/npc-grantmaking-applicationform.md
canonical_url: https://developer.salesforce.com/docs/industries/grantmaking-dev/guide/npc-grantmaking-applicationform.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4e2aa4d84c67055aabe0f58d5b3ccf3a613d6dc24ed739848a948c297ec84b7f
products:
  - Nonprofit
---

# ApplicationForm

Represents an application form submitted by an individual or organization. This object is available in API version 66.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

This object is available only if the Grantmaking license is enabled, Grantmaking is enabled, and Track Applications is turned on.

## Fields

### ApplicationStatus

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Specifies the status of the application.

### BudgetId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The budget that's associated with the application.

  This field is a relationship field.

- **Relationship Name**: Budget
- **Refers To**: Budget

### CompletionDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The date that the application was completed.

### ContactId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The contact that's associated with the application.

  This field is a relationship field.

- **Relationship Name**: Contact
- **Refers To**: Contact

### DueDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The date when the application is due.

### Purpose

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: The purpose of the funding that's requested in the application.

### ReferenceRecordId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The opportunity that's associated with the application.

  This field is a polymorphic relationship field.

- **Relationship Name**: ReferenceRecord
- **Refers To**: Benefit, FundingOpportunity, Program

### ReferralId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The referral that's associated with the application.

  This field is a relationship field.

- **Relationship Name**: Referral
- **Refers To**: Referral

### RequestedAmount

- **Type**: currency
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The amount of funding that's requested in the application.

### Title

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The descriptive name of the application. The name includes the applicant and the program that the applicant is applying to.

### UsageType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: Specifies the type of application.
- **Possible values**:

  - `EmployeeRecruitment`—Talent Recruitment Management
  - `Grantmaking`
  - `Other`
  - `Program`
  - `Volunteer`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [ApplicationFormFeed](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_feed.htm)

  - : Feed tracking is available for the object.

- [ApplicationFormHistory](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_history.htm)

  - : History is available for tracked fields of the object.

- [ApplicationFormOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_ownersharingrule.htm)

  - : Sharing rules are available for the object.

- [ApplicationFormShare](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_share.htm)

  - : Sharing is available for the object.

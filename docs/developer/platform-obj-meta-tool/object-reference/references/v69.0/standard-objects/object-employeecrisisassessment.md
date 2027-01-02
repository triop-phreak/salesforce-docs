---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8f9d7c675e9e26c4a4fa1c3288093e11ef0a4930bd278cd02e449aa5429954b6
title: EmployeeCrisisAssessment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-employeecrisisassessment.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-employeecrisisassessment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 477a1e0ee81df3ef691e66ee9f955e571a4a6ef5a22b02f750f983259212a23d
products:
  - Salesforce Platform
---
# EmployeeCrisisAssessment

Represents a crisis assessment of an Employee.

For Work.com, when an employee responds to a wellness survey, an EmployeeCrisisAssessment record is created based on an employee's answers.

## Version

Introduced in API version 48.0.

In API version 49.0 and later, this object supports reports, criteria-based sharing rules, and history tracking, plus you can exclude individual fields from custom page layouts.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- To access this object, you must be assigned a Workplace Command Center permission set license and the Provides access to Workplace Command Center features system permission.

## Fields

### Assessment

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The employee’s COVID-19 status at the time of the assessment.
- **Possible values:**
  - **COVID-19 Immune or Recovered** — COVID-19 Immune or Recovered
  - **COVID-19 No Symptoms** — COVID-19 No Symptoms
  - **COVID-19 Symptoms or Exposed** — COVID-19 Symptoms or Exposed
  - **COVID-19 Test Negative** — COVID-19 Test Negative
  - **COVID-19 Test Positive** — COVID-19 Test Positive
  - **Declined** — Declined

### AssessmentDate

- **Type:** datetime
- **Properties:** Create, Filter, Sort, Update
- **Description:** The date of the assessment. Required

### AssessmentNumber

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The assessment record number.

### CrisisId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The Crisis that this assessment is associated with.
- **Relationship name:** Crisis
- **Relationship type:** relationship
- **Refers to:** [Crisis](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-crisis.html)

### EmployeeId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Required. The Employee that this assessment is associated with.
- **Relationship name:** Employee
- **Relationship type:** relationship
- **Refers to:** [Employee](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-employee.html)

### SourceAssessment

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The record in the source system that drove this assessment.

### SourceSystem

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The source system that drove this assessment.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [EmployeeCrisisAssessmentHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md): Introduced in API version 49.0.

- [EmployeeCrisisAssessmentOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [EmployeeCrisisAssessmentShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md): Introduced in API version 49.0.


---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4251cb4a236c90ef4d424bc8e8761a8d076c0a341c3a0b69b337df410de480a6
title: Employee2
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-employee2.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-employee2.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 81dace5c33a98ffd7462d3a82b101d694e36027a3dccfa1a6cc0b2ca9afadc46
products:
  - Salesforce Platform
---
# Employee2

Represents an employee within a company or an organization.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Version

Introduced in API version 62.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- This object is available if Talent Recruitment Management is enabled in your org. It’s also available to customers who purchase the Unified Employee license.To access the object, you need one of these permission sets.

User Type Permission Set Internal Users HR Service Workspace Personnel Salesforce Platform Users Employee Hub Community User OR Unified Employee Permission Set OR Work.com License Unified Employee Users Unified Employee Permission Set

## Fields

### AlternateEmail

- **Type:** email
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The employee’s alternate email address.

### ContactId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Relationship name:** Contact
- **Relationship type:** masterdetail
- **Refers to:** [Contact](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contact.html)

### EmployeeNumber

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The employee's unique ID for their organization.

### EmployeeStatus

- **Type:** picklist
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The employee's current work status.
- **Possible values:**
  - **Active** — Active
  - **Inactive** — Inactive
  - **Leave** — Leave
  - **Terminated** — Terminated

### EmployeeType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The employee's full-time or part-time status.
- **Possible values:**
  - **Alumnus** — Alumnus
  - **Contractor** — Contractor
  - **Permanent** — Permanent
  - **Intern** — Intern
  - **Temporary** — Temporary

### EmploymentType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The employee's full-time or part-time status.
- **Possible values:**
  - **Full-Time** — Full-Time
  - **Part-Time** — Part-Time

### ExternalSourceName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 67.0

### FederationIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 67.0

### InternalOrganizationUnitId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The internal organization unit associated with the employee.
- **Relationship name:** InternalOrganizationUnit
- **Relationship type:** relationship
- **Refers to:** [InternalOrganizationUnit](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-internalorganizationunit.html)

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name of the employee record.

### StatusEndDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The planned end date for the employee’s status.

### StatusStartDate

- **Type:** datetime
- **Properties:** Create, Filter, Sort, Update
- **Description:** The start date of the employee’s current status.

### UserId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 65.0
- **Description:** User
- **Relationship name:** User
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [Employee2History](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)


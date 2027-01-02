---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8a0346cfa712dcb098c1df5a2bed306f220aa9653c619a493a030c19548e7b06
title: FiscalYearSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-fiscalyearsettings.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-fiscalyearsettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9573d7b7a46d703353df822e3c9219509fb16941a35b2c3b7f76bffbdbc880a5
products:
  - Salesforce Platform
---
# FiscalYearSettings

Settings to define a custom or standard fiscal year for your organization. This object has a parent-child relationship with the Period object.

## Version

Introduced in API version 7.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules
- As of Spring ’20 and later, only partner users and standard users can access this object.

## Fields

### Description

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 8.0
- **Description:** Description of the setting.

### EndDate

- **Type:** date
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** End date of the fiscal year.

### IsStandardYear

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether the fiscal year is a standard calendar year (`true`) or a custom fiscal year (`false`).
- **Default value:** false

### Name

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** A name for the fiscal year. Limit: 80 characters.

### PeriodId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** ID of the associated fiscal period.
- **Relationship name:** Period
- **Relationship type:** relationship
- **Refers to:** [Period](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-period.html)

### PeriodLabelScheme

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The numbering scheme used for fiscal periods.

### PeriodPrefix

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The prefix of fiscal periods. For example, if `p` is the prefix, then the first period is “P1.”

### QuarterLabelScheme

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The numbering scheme used for fiscal quarters.

### QuarterPrefix

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The prefix of fiscal quarters. For example, if “Q” is the prefix, then the fourth quarter would be “Q4.”

### StartDate

- **Type:** date
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Start date of the fiscal year.

### WeekLabelScheme

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The numbering scheme used for weeks.

### WeekStartDay

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 8.0
- **Description:** The name of the day that starts the week, for example `Monday` or `Sunday`

### YearType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Indicates one of two types of fiscal years, Standard or Custom. Standard denotes the standard Gregorian calendar, while Custom means a fiscal year with a custom structure.


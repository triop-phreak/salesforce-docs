---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d25de95d63bd518ae997807078b51254056ce24f41978f7cef59ae805384ee63
title: HouseholdNamingConfig
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/fundraising/standard-objects/npc-fundraising-api-objects-householdnamingconfig.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/npc-fundraising-api-objects-householdnamingconfig.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1a7c52bf831676f017e134ffb7d169a430948888bbcf8462d6f2f35bae1c1ca6
products:
  - Nonprofit
---

# HouseholdNamingConfig

Represents the definition that controls the automation of household naming and greetings. This object is available in API version 68.0 and later.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules

This object is available only if the Automatic Household Creation and Naming add-on license is enabled.

## Fields

### Description

- **Type**: textarea
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The description of the household naming pattern formula and how it's used.

### DeveloperName

- **Type**: string
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The unique name of the HouseholdNamingConfig.

### ExclusionFormula

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: The optional formula that defines which household members to exclude from household naming. For example: ` {AccountContactRelation.ExcludeForCustomGreeting1__c} == TRUE`

### HshldAcctDestFldApiName

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update, Unique
- **Description**: Specifies the API name of the mapped Account destination field, such as `Account.Name` or `Account.MyCustomGreeting1__c`.

  This restricted picklist includes the Account Name field and custom Account text fields that are at least 80 characters and aren't formula fields.

  Multiple Household Naming Configuration records can’t point to the same destination field. Point each Household Naming Configuration record to a unique Account destination field API name.

### IsActive

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether Household Automatic Naming Configuration is active (`true`) or not (`false`).
- **Default value**: `true`

### MasterLabel

- **Type**: string
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The label of the HouseholdNamingConfig record. A user-friendly name for HouseholdNamingConfig, which is defined when HouseholdNamingConfig is created.

### MaximumMemberCount

- **Type**: int
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: This required field specifies the number of household members to include in the greeting. After the specified number, the member limit suffix is used.

  Valid values are from 1 through 9.

- **Default value**: `2`

### MemberLimitSuffix

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The text string to use when the maximum member count is reached to replace the remaining names. For example, Family.

### NameConjunction

- **Type**: string
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The text string to use to connect pairs of names. For example, `&`, or `and`.

### NamePatternFormula

- **Type**: textarea
- **Properties**: Create, Update
- **Description**: The formula that defines how a household's name is formatted based on the members of the household. For example, `{each:Salutation} {FirstName} {LastName} Family`

## Usage

Use this object to define how Salesforce formats household names and greetings from household members. Each active configuration maps a naming formula to a destination field on Account. When household membership changes, Salesforce recalculates the destination field using the active configurations.

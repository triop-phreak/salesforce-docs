---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8d2a1f0500c92ef62dbcb1b976f7889a39bde462dbc0a6a24d36d0e2ac49ab4b
title: HouseholdNamingApexOutput Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/apex-reference/ns-runtime-industries-household-automation-impl/householdnamingapexoutput/apex-class-householdnamingapexoutput.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/apex-class-householdnamingapexoutput.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2d0db0f4460a452e7f9927aa978d723bc16ee5d4bebf071e45b78dba42221e93
products:
  - Nonprofit
---

# HouseholdNamingApexOutput Class

Represents the result of recalculating names for a household.

## Namespace

[runtime_industries_household_automation_impl](https://developer.salesforce.com/docs/industries/nonprofit-cloud/apex-namespace-runtime-industries-household-automation-impl.md)

- **[HouseholdNamingApexOutput Properties](#householdnamingapexoutput-properties)**

## Usage

The `recalculateHouseholdNames` invocable action returns a list of these results in `householdNamingResults`. Each result contains the generated names, household and member IDs, and any errors.

This class is available when the household naming access permission is enabled. This class is available in API version 68.0 and later.

## HouseholdNamingApexOutput Properties

The following are properties for `HouseholdNamingApexOutput`.

- **[errors](#errors)**

  The error messages returned during household naming.

- **[householdAccountId](#householdaccountid)**

  The ID of the household account whose names were recalculated.

- **[isSuccess](#issuccess)**

  Indicates whether household naming succeeded (`true`) or failed (`false`).

- **[memberIds](#memberids)**

  The IDs of the household members associated with the naming result.

- **[names](#names)**

  The generated names and their destination fields.

### `errors`

The error messages returned during household naming.

#### Signature

`global List<String> errors {get; set;}`

#### Property Value

Type: [List](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_list.htm#apex_methods_system_list)\<[String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)>

### `householdAccountId`

The ID of the household account whose names were recalculated.

#### Signature

`global String householdAccountId {get; set;}`

#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

### `isSuccess`

Indicates whether household naming succeeded (`true`) or failed (`false`).

#### Signature

`global Boolean isSuccess {get; set;}`

#### Property Value

Type: [Boolean](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_boolean.htm#apex_methods_system_boolean)

### `memberIds`

The IDs of the household members associated with the naming result.

#### Signature

`global List<String> memberIds {get; set;}`

#### Property Value

Type: [List](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_list.htm#apex_methods_system_list)\<[String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)>

### `names`

The generated names and their destination fields.

#### Signature

`global List<runtime_industries_household_automation_impl.HouseholdNameApexOutput> names {get; set;}`

#### Property Value

Type: [List](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_list.htm#apex_methods_system_list)\<[runtime_industries_household_automation_impl.HouseholdNameApexOutput](https://developer.salesforce.com/docs/industries/nonprofit-cloud/householdnameapexoutput/apex-class-householdnameapexoutput.md#householdnameapexoutput-class)>

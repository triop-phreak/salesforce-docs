---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: da33f3f13845bc92f7c3b0c97f4f083af1ee6558eb9bd5997ca1724332fd4d4b
title: HouseholdCreationApexOutput Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/apex-reference/ns-runtime-industries-household-automation-impl/householdcreationapexoutput/apex-class-householdcreationapexoutput.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/apex-class-householdcreationapexoutput.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a17340a6ccdcdc53546b90c80ee2020b5a562cfe30ea9428bdead05b63af5b13
products:
  - Nonprofit
---

# HouseholdCreationApexOutput Class

Represents the result of creating a household for a person account.

## Namespace

[runtime_industries_household_automation_impl](https://developer.salesforce.com/docs/industries/nonprofit-cloud/apex-namespace-runtime-industries-household-automation-impl.md)

- **[HouseholdCreationApexOutput Properties](#householdcreationapexoutput-properties)**

## Usage

The `createHouseholdsForPersonAcct` invocable action returns a list of these results in `householdResults`. Each result identifies the person account, related household records, and whether processing succeeded.

This class is available when the household automation access permission is enabled. This class is available in API version 68.0 and later.

## HouseholdCreationApexOutput Properties

The following are properties for `HouseholdCreationApexOutput`.

- **[accountContactRelationId](#accountcontactrelationid)**

  The ID of the account contact relationship associated with the household membership.

- **[errorCode](#errorcode)**

  The error code returned when household processing fails.

- **[errorMessage](#errormessage)**

  The message describing why household processing failed.

- **[householdAccountId](#householdaccountid)**

  The ID of the household account associated with the person account.

- **[isSuccess](#issuccess)**

  Indicates whether household processing succeeded for the person account (`true`) or failed (`false`).

- **[newlyCreated](#newlycreated)**

  Indicates whether a new household was created (`true`) or an existing household was used (`false`).

- **[partyRelationshipGroupId](#partyrelationshipgroupid)**

  The ID of the party relationship group associated with the household.

- **[personAccountId](#personaccountid)**

  The ID of the person account processed by the action.

### `accountContactRelationId`

The ID of the account contact relationship associated with the household membership.

#### Signature

`global String accountContactRelationId {get; set;}`

#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

### `errorCode`

The error code returned when household processing fails.

#### Signature

`global String errorCode {get; set;}`

#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

### `errorMessage`

The message describing why household processing failed.

#### Signature

`global String errorMessage {get; set;}`

#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

### `householdAccountId`

The ID of the household account associated with the person account.

#### Signature

`global String householdAccountId {get; set;}`

#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

### `isSuccess`

Indicates whether household processing succeeded for the person account (`true`) or failed (`false`).

#### Signature

`global Boolean isSuccess {get; set;}`

#### Property Value

Type: [Boolean](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_boolean.htm#apex_methods_system_boolean)

### `newlyCreated`

Indicates whether a new household was created (`true`) or an existing household was used (`false`).

#### Signature

`global Boolean newlyCreated {get; set;}`

#### Property Value

Type: [Boolean](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_boolean.htm#apex_methods_system_boolean)

### `partyRelationshipGroupId`

The ID of the party relationship group associated with the household.

#### Signature

`global String partyRelationshipGroupId {get; set;}`

#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

### `personAccountId`

The ID of the person account processed by the action.

#### Signature

`global String personAccountId {get; set;}`

#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

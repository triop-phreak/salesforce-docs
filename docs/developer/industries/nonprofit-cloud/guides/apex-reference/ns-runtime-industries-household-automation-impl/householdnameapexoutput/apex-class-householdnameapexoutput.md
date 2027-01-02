---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f142a73c2da1707279be66af8e8a8b6085d8557d7ad275d80e86f24b912c12b6
title: HouseholdNameApexOutput Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/apex-reference/ns-runtime-industries-household-automation-impl/householdnameapexoutput/apex-class-householdnameapexoutput.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/apex-class-householdnameapexoutput.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e88ac9861ed117fef3614cf267de3af91ccd1db9a58418d6d603abbab3cf234e
products:
  - Nonprofit
---

# HouseholdNameApexOutput Class

Represents a generated household name and its destination field.

## Namespace

[runtime_industries_household_automation_impl](https://developer.salesforce.com/docs/industries/nonprofit-cloud/apex-namespace-runtime-industries-household-automation-impl.md)

- **[HouseholdNameApexOutput Properties](#householdnameapexoutput-properties)**

## Usage

The `names` property of `HouseholdNamingApexOutput` contains a list of these results. Each result pairs a generated value with the household account field that receives it.

This class is available when the household naming access permission is enabled. This class is available in API version 68.0 and later.

## HouseholdNameApexOutput Properties

The following are properties for `HouseholdNameApexOutput`.

- **[destinationField](#destinationfield)**

  The name of the household account field that receives the generated value.

- **[generatedName](#generatedname)**

  The generated household name or greeting for the destination field.

### `destinationField`

The name of the household account field that receives the generated value.

#### Signature

`global String destinationField {get; set;}`

#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

### `generatedName`

The generated household name or greeting for the destination field.

#### Signature

`global String generatedName {get; set;}`

#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

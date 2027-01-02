---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c8e668f61dd7203509f91f6c8a4d7ed5f2768dc3ab72bdb954a89ff923086fd6
title: CalculateTaxType Enum
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-commercetax/calculatetaxtype/apex-enum-commercetax-calculatetaxtype.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-enum-commercetax-calculatetaxtype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9b79558f9a4b640efe3869bd2fe8a9ac550ec2a58ec982740c86af6b8a3b42a3
products:
  - Salesforce Platform
---

# CalculateTaxType Enum

Shows whether a tax calculation request is for estimated or actual tax.

## Usage

Used by the [CalculateTaxRequest](https://developer.salesforce.com/docs/platform/apex-ref/references/calculatetaxrequest/apex-class-commercetax-calculatetaxrequest.md) and [CalculateTaxResponse](https://developer.salesforce.com/docs/platform/apex-ref/references/calculatetaxresponse/apex-class-commercetax-calculatetaxresponse.md) class methods.

## Enum Values

The `commercetax.CalculateTaxType` enum includes these values.

|Value|Description|
|-----|-----------|
|`Actual`|Specifies that the tax calculation service should calculate the finalized (actual) tax for the requested line items.|
|`Estimated`|Specifies that the tax calculation service should estimate the tax for the requested line items.|


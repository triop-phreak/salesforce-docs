---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 26c1839056484c559d7fba0508631bf510eeccb4d1ed1b2a83cd823b46be534b
title: RequestType Enum
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_enum_commercetax_RequestType.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_enum_commercetax_RequestType.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: f577a8db3f1710f64686c360680de45db78bc5d6973b557f8c609c4167a13af4
description: Shows the type of tax request made to the tax engine.
---
# RequestType Enum

Shows the type of tax request made to the tax engine.

## Usage

Used by the [TaxEngineContext](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_commercetax_TaxEngineContext.htm#apex_class_commercetax_TaxEngineContext "Wrapper class that stores details about the type of a tax calculation request.") class method.

## Enum Values

The commercetax.RequestType enum includes these values.

| Value | Description |
| --- | --- |
| CalculateTax | Represents a request to calculate tax on a list of taxable line items. |
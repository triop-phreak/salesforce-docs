---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: b098247d424a988201997691352eab1865ebd2104420a50ca251f4a453cfdbe5
title: Check Value
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/rpa-builder/6.6/toolbox-variable-handling-check-value.md
canonical_url: https://docs.mulesoft.com/rpa-builder/6.6/toolbox-variable-handling-check-value
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 9b5089c73f2b5d98d50196dc8b5101a2862555d9a142c35ea5e7c7a9da97a0b9
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.6"
latest: false
---
---
product: RPA Builder
version: 6.6
---

# Check Value

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

This _Action Step_ allows you to compare two numerical or alphanumerical (case-sensitive and
case-insensitive) values to each other, using different comparison methods.

## Properties

**Compare Settings**

- **Compare Mode** Decide whether to compare two numerical or alphanumerical values to each other.
  When using alphanumeric comparison, the ASCII values of the given characters will be compared. For
  example, "B" has an ASCII value of 66 and "a" has an ASCII value of 97, so "a" is greater than
  "B", so "a" is greater than "B" would be true if upper and lower case are taken into consideration
  when comparing (Compare Alphanumeric (case-sensitive)) and false if upper and lower case are not
  taken into consideration (Compare Alphanumeric (case-sensitive)).

- **Compare Operator** Define how the two values should be compared. You can choose whether the
  values need to be equal or unequal, or if one should be greater than or smaller than the other.

**Compare Values**

- **Value 1** Value to the left of the compare operator, e.g. a in a>b

- **Value 2** Value to the right of the compare operator, e.g. b in a>b

## Inbound Variables

**Compare Value 1** Value to the left of the compare operator, e.g. a in a>b

**Compare Value 2** Value to the right of the compare operator, e.g. b in a>b

## Outbound Variables

**Compare Result** Returns whether the comparison was successful or not (Bool)

## Wizard

Note that both comparison values can be mapped to variables.

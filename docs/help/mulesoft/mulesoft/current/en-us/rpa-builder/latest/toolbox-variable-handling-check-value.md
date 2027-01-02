---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: dab089531d4c4ef4e2a1e9ccf8f36081191cee6898049f5b03009fdc2a56c4cc
title: Check Value
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/rpa-builder/latest/toolbox-variable-handling-check-value.md
canonical_url: https://docs.mulesoft.com/rpa-builder/latest/toolbox-variable-handling-check-value
source_site: docs.mulesoft.com
content_type: documentation
content_hash: bcd7b4e52efc8ca6e25dd8ed4475d4cc055fb3ee9e242551d9b886d6e4dff4b5
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.7"
latest: true
---
---
product: RPA Builder
version: 6.7
is-latest-version: true
---

# Check Value

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

This action step allows you to compare two numerical or alphanumerical (case-sensitive and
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

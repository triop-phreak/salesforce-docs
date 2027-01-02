---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: a2289fa393eb090bd7197ed0b47ac01fe4399a1b9b0a817cd828ebc3ae7328df
title: Testing Regular Expressions
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/rpa-builder/6.6/advanced-concepts-using-regular-expressions-testing-regular-expression.md
canonical_url: https://docs.mulesoft.com/rpa-builder/6.6/advanced-concepts-using-regular-expressions-testing-regular-expression
source_site: docs.mulesoft.com
content_type: documentation
content_hash: bd3eff6e3c553ebe99371c057768a83d5be36e27351c926f8c710fe06699bd90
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

# Testing Regular Expressions

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

The _Regex Tester_ is a tool in RPA Builder that enables you to create and test regular expressions.
You can open the _Regex Tester_ in three different ways:

- In the top menu bar, click **Tools** → **Open Regex Tester**.

- In the top menu bar, click the **Open Regex Tester** button
  (![Regex Tester icon](/mulesoft/current/en-us/rpa-builder/6.6/_images/advanced-concepts-using-regular-expressions-testing-regular-expression-image1.png)).

- In an _Action Step_ that supports Regex, click the **Test Regex** button
  (![Regex Tester icon](/mulesoft/current/en-us/rpa-builder/6.6/_images/test-regex-icon.png)).

  Opening the _Regex Tester_ this way automatically transfers any regular expressions and text
  patterns associated with the _Action Step_ to the tool.

## Regex Tester Wizard

![Regex Tester wizard](/mulesoft/current/en-us/rpa-builder/6.6/_images/advanced-concepts-using-regular-expressions-testing-regular-expression-image2.png)

- **Regex**

  Enter the regular expression that you want to test. Commonly used regular expressions can be
  selected from the **Commonly used Regex** table by double clicking on the desired entry.

- **Test Pattern**

  Enter a piece of text that you wish to use for testing the regular expression. Click the Execute
  Test button to run the test. Matches will be highlighted in the **Test Pattern** field.

- **Commonly used Regex**

  This table contains commonly used regular expressions that can be used in the **Regex** field.
  Double click on the desired entry to transfer it to the _Regex_ field.

## See Also

- [Regex Examples](https://docs.mulesoft.com/rpa-builder/6.6/advanced-concepts-using-regular-expressions-examples)

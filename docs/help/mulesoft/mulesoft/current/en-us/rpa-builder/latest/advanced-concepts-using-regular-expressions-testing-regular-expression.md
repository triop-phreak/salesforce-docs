---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 721efb5986cfdf3d01d1579e42a8bbc837bd1ed5c5ed69e4365d13e79e8061fb
title: Testing Regular Expressions
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/rpa-builder/latest/advanced-concepts-using-regular-expressions-testing-regular-expression.md
canonical_url: https://docs.mulesoft.com/rpa-builder/latest/advanced-concepts-using-regular-expressions-testing-regular-expression
source_site: docs.mulesoft.com
content_type: documentation
content_hash: fa56ea03f50a19079f05f71796d778d6ba24c9518012378223c2271c0a34f783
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

# Testing Regular Expressions

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

The _Regex Tester_ is a tool in RPA Builder that enables you to create and test regular expressions.
You can open the _Regex Tester_ in three different ways:

- In the top menu bar, click **Tools** → **Open Regex Tester**.

- In the top menu bar, click the **Open Regex Tester** button
  (![Regex Tester icon](/mulesoft/current/en-us/rpa-builder/latest/_images/advanced-concepts-using-regular-expressions-testing-regular-expression-image1.png)).

- In an action step that supports Regex, click the **Test Regex** button
  (![Regex Tester icon](/mulesoft/current/en-us/rpa-builder/latest/_images/test-regex-icon.png)).

  Opening the _Regex Tester_ this way automatically transfers any regular expressions and text
  patterns associated with the action step to the tool.

## Regex Tester Wizard

![Regex Tester wizard](/mulesoft/current/en-us/rpa-builder/latest/_images/advanced-concepts-using-regular-expressions-testing-regular-expression-image2.png)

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

- [Regex Examples](https://docs.mulesoft.com/rpa-builder/latest/advanced-concepts-using-regular-expressions-examples)

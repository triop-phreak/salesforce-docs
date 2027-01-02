---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 865b10d17e0b03ce7610a8ac3ddbe293e3aad99e175e902843d7f329b0ec8476
title: Check Web Element
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/rpa-builder/6.6/toolbox-web-automation-check-web-element.md
canonical_url: https://docs.mulesoft.com/rpa-builder/6.6/toolbox-web-automation-check-web-element
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 5fff9f13b124985b6bca28ec824068d368b61c9b7177872b9c5876918fc86f7b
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

# Check Web Element

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Use this _Web Automation_ object to verify if a website or web application element was loaded
properly and how long this took. The _Check Element_ object can be used on any website element.

## Properties

**Expected Value** Define the value that the attribute must have to be valid

**Use regular expression** Use this function if you want to use a regular expression when checking
the value of a selected attribute. For an introduction to regular expressions, see Section
[Using Regular Expressions](https://docs.mulesoft.com/rpa-builder/6.6/advanced-concepts-using-regular-expressions).

**Invert Check logic** If enabled, the _Check Element_ object waits until the defined web element
cannot be found any more, instead of waiting for it to appear.

## Inbound Variables

**Attribute to check**

**Check Value**

**InvertLogic**

**Regular expression**

**Element XPath**

**WindowTitle**

## Outbound Variables

The Action Step _Check Element_ possesses no outbound variables.

## Wizard

When you select the element you want to check using the _Browser Wizard_, the available attributes
for the element are listed in a drop-down menu. After you have chosen an attribute, an expected
value must be defined for that attribute. The current value will automatically be set as the
default.

You can also use regular expressions to match the expected value. For more information about regular
expressions see Section [Using Regular Expressions](https://docs.mulesoft.com/rpa-builder/6.6/advanced-concepts-using-regular-expressions).

This check works as follows:

<table><colgroup><col> <col> <col></colgroup><thead><tr><th></th><th><strong>Normal check logic</strong></th><th><strong>Invert check logic</strong></th></tr></thead><tbody><tr><td><p><strong><em>Attribute to check</em> is empty</strong></p></td><td><p>Only checks if there is an element at the given XPath for the given timeout period. Fails if no element can be found at the XPath for the whole timeout.</p></td><td><p>Checks if there is <strong>no</strong> element at the given XPath or waits until it disappears. Fails if an element is detected during the timeout period.</p></td></tr><tr><td><p><strong><em>Attribute to check</em> has an entry</strong></p></td><td><p>In addition to the check above, if the element is found, checks if the attribute to check is equal to the <em>Expected Value</em>. Fails if the attribute does not equal the expected value during the whole timeout period.</p></td><td><p>In addition to the check above, if the element is found, checks if the attribute to check is <strong>not</strong> equal to the <em>Expected Value</em>. Fails if the attribute equals the expected value at any point during the whole timeout. Note that this check will be instantly successful if the element cannot be found at all!</p></td></tr></tbody></table>

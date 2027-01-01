---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 98857edeaf00f24efc7f7feb1aa6f87dee855c198d3c182bbf4d602626b8bec8
title: "& and + (Concatenate)"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/customize_functions_and_concatenate.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.customize_functions_and_concatenate.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4b003b5ce4dff9b4c099ced627629aff357a4b79f13da216594f806c8122e87e
description: Connects two or more strings.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# & and + (Concatenate)

Connects two or more strings.

## Use

string1&string2 and replace each string with merge fields, expressions, or other values.

![Trip Expense Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_example.png)

Trip Expense Example

`"Expense-" & Trip_Name__c & "-" & ExpenseNum__c`

This formula displays the text Expense- followed by trip name and the expense number. This is a text formula field that uses an expense number custom field.
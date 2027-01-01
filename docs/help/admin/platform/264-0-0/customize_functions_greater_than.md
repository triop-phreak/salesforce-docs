---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: afc51b3f59377f2e5153098c90b7ff374d9101ad0ff21e26dcd7637080ebacad
title: "> (Greater Than)"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/customize_functions_greater_than.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.customize_functions_greater_than.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9fa93b51eebb935b61f21e24326e6edad8c0f1cb69f858626e75588a899a1c85
description: Evaluates if a value is greater than the value that follows this symbol.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# \> (Greater Than)

Evaluates if a value is greater than the value that follows this symbol.

## Use

value1 > value2 and replace each value with merge fields, expressions, or other numeric values.

![Net Worth Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_example.png)

Net Worth Example `IF(commission__c > 1000000, "High Net Worth", "General")` assigns the High Net Worth value to a commission greater than one million. Note, this is a text formula field that uses a commission custom field.
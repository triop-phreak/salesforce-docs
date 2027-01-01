---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: accfc9b2588d18efa2928e0f79614e69f6336ea65fd56c19ff8330ff3ed49705
title: ">= (Greater Than or Equal)"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/customize_functions_greater_than_or_equal.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.customize_functions_greater_than_or_equal.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4ccbaf9250d1e826d8fe242e75b1b7967b128562488239ec19cfc7c6aecc95eb
description: Evaluates if a value is greater than or equal to the value that follows this symbol.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# \>= (Greater Than or Equal)

Evaluates if a value is greater than or equal to the value that follows this symbol.

## Use

value1 >= value2 and replace each `value` with merge fields, expressions, or other numeric values.

![Commission Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_example.png)

Commission Example

`IF(Commission__c >= 1000000, "YES", "NO")` assigns the YES value with a commission greater than or equal to one million. Note, this is a text formula field that uses a custom currency field called Commission.
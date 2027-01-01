---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a9dc41fcf8934af7facca04b6e6c5d4c14a6edc791cd9ed8d5f611c41d642fcf
title: AND
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/customize_functions_and1.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.customize_functions_and1.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7905dcf3120394096b65e52186b880f38092227e40f81990460e52d6c041ebcb
description: Returns a TRUE response if all values are true; returns a FALSE response if one or more values are false.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# AND

Returns a TRUE response if all values are true; returns a FALSE response if one or more values are false.

Use the [&& (AND)](https://help.salesforce.com/s/articleView?id=platform.customize_functions_and.htm&release=264.0.0&type=5 "Evaluates if two values or expressions are both true. Use this operator as an alternative to the logical function AND.") function as an alternative to the operator.

## Use

`AND(logical1,logical2,...)` and replace logical1,logical2,... with the values that you want evaluated.

![Formula Field Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_example.png)

Formula Field Example

`IF(AND(Price<1,Quantity<1),"Small", null)`

This formula displays Small if the price and quantity are less than one. This field is blank if the asset has a price or quantity greater than one.
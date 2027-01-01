---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ae9991e53ff1547e5d21d5f40f4c2ee76f77293827bf7d4085f403078c748bee
title: Utils Date Function
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_frameworkapi_utils_utilsdatefunctions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_frameworkapi_utils_utilsdatefunctions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b32151b23eacff9cfdf9f440ba7d19506d63c16f32d34ae1933d0147c7cb485f
description: The Utils Date function contains a set of functions, which you can use to create dates. These functions ensure that dates are always used and localized with correct data types.
products:
  - Consumer Goods
release: "264"
---
# Utils Date Function

The `Utils Date function` contains a set of functions, which you can use to create dates. These functions ensure that dates are always used and localized with correct data types.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

The Utils Date function consists of these functions:

- `createDateByMillisec()`
- `createDateByString()`
- `createSpecificDate()`

- **[createDateByMilliSec()](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_frameworkapi_utils_createdatebymillisec.htm&release=264.0.0&type=5)**  
    Use this function to create a date based on the specified number for milliseconds. The input value represents milliseconds since 1.1.1970.
- **[createDateByString()](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_frameworkapi_utils_createdatebystring.htm&release=264.0.0&type=5)**  
    Use this function to create a date object based on the specified data string. This function is identical to the new `Date(<string>)` function that’s available in the JavaScript Date API.
- **[createSpecificDate()](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_frameworkapi_utils_createspecificdate.htm&release=264.0.0&type=5)**  
    Use this function to create a date based on the specified parameters.
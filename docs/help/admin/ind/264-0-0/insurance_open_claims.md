---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 16ddd7e98ef04330c0b4a53dfa9e6fe6269b493d0cad5ff7682ddaee8aadc712
title: Open Claims
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_open_claims.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_open_claims.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a82909acdd37137096e0eae824edb702473e361aafe7d878e3143f159d9df104
description: Use the Open Claims Data Processing Engine template to get a list of open claims.
products:
  - Insurance
release: "264"
---
# Open Claims

Use the Open Claims Data Processing Engine template to get a list of open claims.

The Open Claims Data Processing Engine template includes these key nodes:

  
| Node Name | Node Type | Description |
| --- | --- | --- |
| Claims | Data Source | The data source for claims. |
| Accounts | Data Source | The data source for accounts. |
| Status | Filter | Filters claims that are in Open status. |
| Open Claims | Writeback Object | The dataset containing open claims. |
| Claims and Accounts | Join | Joins claim details with account and policy details. |
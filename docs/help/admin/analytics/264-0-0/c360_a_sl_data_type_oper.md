---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 732992a13823775e8700355b3c3c3774ad68849e44701e203618d124667bcfc1
title: Filter Operators
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/c360_a_sl_data_type_oper.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_data_type_oper.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 876f873055bdbca67b652ad6e69756d3b10cd16376b3cfa2226ae9b2d56fdf57
description: Filter operators are used when creating filters in calculated fields.
products:
  - Data 360
release: "264"
---
# Filter Operators

Filter operators are used when creating filters in calculated fields.

These operators are currently supported:

- Equals
- Does Not Equal
- Between
- Less than
- Less than or equal to
- Greater than
- Greater than or equal to
- Is Empty
- Is not Empty
- Contains
- Contains (Ignore Case)
- Not Contains
- Not Contains (Ignore Case)
- Starts With
- Starts With (Ignore Case)
- Does Not Start With
- Does Not Start With (Ignore Case)
- Does Not End With
- Does Not End With (Ignore Case)
- Is Null
- Is Not Null

Valid operators for date/datetime:

- Fiscal Year—Current Fiscal Year, Previous Fiscal Year, Next Fiscal Year, Current Fiscal Year To Date, Previous Fiscal Year To Date
- Fiscal Quarter—Current Fiscal Quarter, Previous Fiscal Quarter, Next Fiscal Quarter, Current Fiscal Quarter To Date, Previous Fiscal Quarter To Date
- Calendar Year—Current Year, Previous Year, Next Year, Current Year To Date, Previous Year To Date
- Calendar Quarter—Current Quarter, Previous Quarter, Next Quarter, Current Quarter To Date, Previous Quarter To Date
- Calendar Month—Current Month, Previous Month, Next Month, Current Month To Date, Previous Month To Date
- Calendar Week—Current Week, Previous Week, Next Week
- Day—Last 7 Days, Last 30 Days, Last 90 Days, Last 180 Days, Next 7 Days, Next 30 Days, Next 90 Days, Next 180 Days
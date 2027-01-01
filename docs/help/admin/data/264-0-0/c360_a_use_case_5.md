---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 92f71cdc27e7dccc3388726670127ccd6e2e7a069212701003cdc76203ac7852
title: "Use Case 5: Calculate Revenue"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_use_case_5.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_use_case_5.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 123dec85b31331ea46c5ed947369db3d57f78552241f01c61477571df726077f
description: This use case calculates revenue by a defined margin.
products:
  - Data 360
release: "264"
---
# Use Case 5: Calculate Revenue

This use case calculates revenue by a defined margin.

 
| Raw Data | Goal |
| --- | --- |
| Column named Revenue. | Create the formula field “Revenue Plus Margin” and add a 5% margin to the revenue. |

1. For Field Label, enter Revenue Plus Margin.
2. For Formula Return Type, select Number.
3. In the syntax editor, enter the formula: sourceField\[‘Revenue’\]\*1.05.
4. In the test input box, validate the formula using this combination.
    
    - “Revenue” with the value of “10” returns “10.5”.
5. Click **Save**.
6. Verify that “Revenue Plus Margin” is added as a field.
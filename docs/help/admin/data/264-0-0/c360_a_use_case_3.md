---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 91e55af09b740a40bbad6659046b23426136cd6c1dad7ff38ed400bc41462141
title: "Use Case 3: Set a Hard-Coded Value for the Organization Unit Identifier"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_use_case_3.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_use_case_3.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dc25e73b39653d6cd69daec9710eb7a02d324ebada11582b4215ac2026d5a9bd
description: This use case sets a hard-coded value for the Organization Unit Identifier in Object Details and allows you to specify a business unit in your Data 360 data.
products:
  - Data 360
release: "264"
---
# Use Case 3: Set a Hard-Coded Value for the Organization Unit Identifier

This use case sets a hard-coded value for the Organization Unit Identifier in Object Details and allows you to specify a business unit in your Data 360 data.

 
| Raw Data | Goal |
| --- | --- |
| Raw data doesn’t have any reference to the business unit, but every row of data comes from the Finance Department. | Create the formula field “Business Unit” with the hard-coded value “Finance Department”. Set the Business Unit as the Organization Unit Identifier in Object Details. |

1. For Field Label, enter Business Unit.
2. Select Text for the Formula Return Type.
3. In Tranformation Formula, enter “Finance Department” or ’Finance Department'.
4. Click **Save**.
5. Verify that “Business Unit” is added as a formula field.
6. In the Organization Unit Identifier dropdown, select **Business Unit**.
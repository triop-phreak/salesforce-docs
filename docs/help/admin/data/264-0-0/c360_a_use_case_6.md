---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cd1c229e79db4770d357cad505cb05ab9a6e9592890c1f3d1efb855f7899b756
title: "Use Case 6: Add the Date and Time Field to Engagement Streams"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_use_case_6.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_use_case_6.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c8da4af1e068ab42ccbf4a69d34658a9967daffb81133dbd9ecbbbfaaad040f5
description: This use case locates engagement streams that have no set date and updates them since a date is required.
products:
  - Data 360
release: "264"
---
# Use Case 6: Add the Date and Time Field to Engagement Streams

This use case locates engagement streams that have no set date and updates them since a date is required.

 
| Raw Data | Goal |
| --- | --- |
| Raw data has no date, but you want to set the data as Category = “Engagement”. | Create the formula field “Today’s Date” and set the formula to the “Event Date & Time” on Object Details. |

1. For Field Label, enter Today’s Date.
2. For Formula Return Type, select Date.
3. In the syntax editor, enter the formula: TODAY().
4. Click **Save**.
5. Verify that “Today’s Date” is added as a field.
6. In Object Details, select the new field for Event Date & Time.
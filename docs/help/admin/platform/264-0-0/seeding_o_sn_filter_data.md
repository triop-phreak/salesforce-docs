---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cf432b2625e11907143494116c3a3b23b47e3365cd268f4075c11db6c6aaffc7
title: Filter the Data for Seeding in ServiceNow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/seeding_o_sn_filter_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.seeding_o_sn_filter_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c4d514ad4c340fc3ce5810ccd9a8ef60e2947c2fda2b93d044aa9c1a8afe5d9c
description: Control the number and order of records and the type of records that are seeded for a selected template table with the Filter option.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Filter the Data for Seeding in ServiceNow

Control the number and order of records and the type of records that are seeded for a selected template table with the Filter option.

1. In the Template Builder tab of a selected template, click Edit.
    
    The template transitions to Edit mode.
2. Display the Filters window for a table, using one of the following methods:
    - In the table, click the filter icon.
    - In the table, click the three dots button to display its node context menu. Then, in the menu, click Filter.
3. In the Limit section, from the drop-down menu, select one of following options:
    - No limit - do not limit the number of records that are retrieved for the table. All of the table's records are retrieved.
    - limit to the oldest... - limit the number of records that are retrieved for the table to the oldest <n> records, based on creation date.
    - limit to the newest... - limit the number of records that are retrieved for the table to the newest <n> records, based on creation date.
4. Enter the maximum number of records (the <n> value) to apply to the limit that you defined in the previous step.
5. Click Save.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 095baedbd5579cb4e0e5154659a2486e2048d1599b3ba59678772d345e766146
title: Data Row Usage for Workspaces in Marketing Cloud Intelligence
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_getstarted_wspace_row.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_getstarted_wspace_row.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6c9c18b157d8f58157dc99ecdff4045619d46e979f573bf499fa794a7204159f
description: Data row usage is calculated as the sum of rows in Marketing Cloud Intelligence’s database for a specific account or workspace. The row count is mainly affected by the lowest level entity in your data, multiplied by the number of days for which there is measurement data.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Data Row Usage for Workspaces in Marketing Cloud Intelligence

Data row usage is calculated as the sum of rows in Marketing Cloud Intelligence’s database for a specific account or workspace. The row count is mainly affected by the lowest level entity in your data, multiplied by the number of days for which there is measurement data.

An account can store a set number of rows in the Marketing Cloud Intelligence database. You can divide the number of rows between the workspaces in the account. At the workspace level, you can view its row usage and the number of rows distributed between the different data streams.

#### See Also

- [Data Row Usage in Marketing Cloud Intelligence](https://help.salesforce.com/s/articleView?id=mktg.dato_getstarted_manage_data_usage.htm&release=264.0.0&type=5 "When you upload a file into Marketing Cloud Intelligence, each row of data in the file occupies a row of data in the Intelligence database. Row usage is calculated as the sum of rows in the database for a specific account or workspace. Each Intelligence account has a set number of rows in the database that can be divided between the workspaces in the account.")
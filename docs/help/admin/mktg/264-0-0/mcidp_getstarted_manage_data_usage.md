---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 66e48c19577e62d560a3848032adbe05c4c65e9a3267e3110525cc2619c54f5d
title: MDP Data Row Usage
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_getstarted_manage_data_usage.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_getstarted_manage_data_usage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cb88a0a26ca7ba02676c9093c9647b80e06faabecd48b01936cebfb4761fe6c0
description: When you upload data into Salesforce Marketing Intelligence Data Pipelines, each row of data in the source file occupies a row of data in MDP. Each MDP account has a set number of rows, depending on the license acquired, that can be divided among the workspaces in the account.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# MDP Data Row Usage

When you upload data into Salesforce Marketing Intelligence Data Pipelines, each row of data in the source file occupies a row of data in MDP. Each MDP account has a set number of rows, depending on the license acquired, that can be divided among the workspaces in the account.

Each time a file is processed in MDP, the number of rows in the processed file counts toward your row quota.

For example, the count includes when you create or update a new data stream, create, update, or delete data classification records, or when you fix unclassified records.
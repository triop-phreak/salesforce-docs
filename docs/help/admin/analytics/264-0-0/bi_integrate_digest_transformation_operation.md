---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3d40793b292562c1e1c53867e1b30f907689c15ae5272d347e5bbcda97863283
title: digest Parameters
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_integrate_digest_transformation_operation.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_digest_transformation_operation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3152c0b339edbcdb96b92a69d6b25a16fea1affe974708af599219348d1598a7
description: When you define a digest transformation, you set the action attribute to digest and specify the parameters.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# digest Parameters

When you define a digest transformation, you set the action attribute to `digest` and specify the parameters.

This table describes the input parameters.

  
| Parameter | Required? | Value |
| --- | --- | --- |
| connectionName | Yes | Name of the connection used to sync the data. |
| object | Yes | The connected object that you want to extract data from. |
| fields | Yes | An array of names of the fields that you want to extract. |
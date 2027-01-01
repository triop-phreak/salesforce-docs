---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 84eb497fd8ea82e66fabca8e161ccab8b92f4bd0cdf44bee9a4f14d54b18d391
title: Use Primitive Data Types Only with Job Context
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rn_b2c_use_primitive_data_types_je.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_use_primitive_data_types_je.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 866071c1e669f5d2f5331274bcb6c44ef1cf678398ebbe062a2002a9b5dff4a0
description: Jobs that store non-primitive data types of values, for example, arrays and objects, in dw.job.JobExecution.getContext() now fail. Previously, the job logged a warning, ignored the invalid value, and continued.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Use Primitive Data Types Only with Job Context

Jobs that store non-primitive data types of values, for example, arrays and objects, in `dw.job.JobExecution.getContext()` now fail. Previously, the job logged a warning, ignored the invalid value, and continued.
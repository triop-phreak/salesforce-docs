---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f8707f3e4cc6d4c51e05265032202f15cb6386073b9b031ddbefdd04e5af9875
title: A Unique ID Was Added to Log Files for Jobs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rn_job_file_names_b2c_21_2_w8552701_la.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rn_job_file_names_b2c_21_2_w8552701_la.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 41b5796769ea47de4aef7197a4c40ad0a0d0ae777086121bc1bcaad1ca9d2838
description: The name of the log file for a job executed in the new job framework now includes a unique ID.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# A Unique ID Was Added to Log Files for Jobs

The name of the log file for a job executed in the new job framework now includes a unique ID.

How: For example, a log file previously named Job-MyCustomJob-20201201103417145.log is now named something like Job-MyCustomJob-1e9420b5e6ae0e2bd3c99a4317.log.

The ID ensures that two job executions that occur in short succession don’t use the same name for the log file.

#### See Also

- [Jobs](https://documentation.b2c.commercecloud.salesforce.com/DOC3/index.jsp?topic=%2Fcom.demandware.dochelp%2Fcontent%2Fb2c_commerce%2Ftopics%2Fjobs%2Fb2c_job_creation_management.html)
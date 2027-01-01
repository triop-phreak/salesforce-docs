---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1a2aa788c9398ddd92825be1759a2c22c90e6f9e5d5fae4c3d3fbcc6f5295d49
title: Legacy B2C Commerce Jobs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_legacy_jobs.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_legacy_jobs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a8f02c0eede2a1dcb450f89633a666afbb3a2d812f5cfa892e10d674a0367ce2
description: A legacy job runs a pipeline and is still available under Jobs (Deprecated). Use the new job framework to create and manage jobs.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Legacy B2C Commerce Jobs

A legacy job runs a pipeline and is still available under Jobs (Deprecated). Use the new job framework to create and manage jobs.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

A legacy job runs a pipeline. Legacy jobs are listed at **Administration** | **Operations** | **Jobs (Deprecated)**.

The new job framework has many advantages.

- Use ready-made steps that require no coding.
- Developers can create custom job steps using their preferred IDE to write a CommonJS module.
- Use flows to set up parallel execution of job steps.
- Start and monitor jobs using Open Commerce API (OCAPI).
- Monitor the progress of jobs in Business Manager.

A legacy custom job that has been migrated has flows, appears on the Jobs list, and is no longer a legacy job.

- **[Create a Legacy B2C Commerce Job](https://help.salesforce.com/s/articleView?id=cc.b2c_create_job_legacy.htm&release=264.0.0&type=5)**  
    Legacy B2C Commerce jobs use pipelines that a developer creates using the UX Studio plug-in to the Eclipse IDE. This functionality is available but is deprecated. Create jobs with the new job framework.

#### See Also

- [Configure B2C Commerce Jobs](https://help.salesforce.com/s/articleView?id=cc.b2c_creating_jobs.htm&release=264.0.0&type=5 "Create B2C Commerce jobs with the new job framework. Pipeline jobs from the earlier framework remain in Business Manager.")
- [B2C Commerce Job Flows](https://help.salesforce.com/s/articleView?id=cc.b2c_job_flows.htm&release=264.0.0&type=5 "A flow controls the sequence in which B2C Commerce executes job steps. Every job must contain at least one flow. Each flow must contain at least one step.")
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 68af924326da311e344745474ee860d0dd77874b55b2a85ee1a6c56341b8427e
title: B2C Commerce Job Flows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_job_flows.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_job_flows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d87136102c1acb06c3fa2f6a3fed8fc06a921f2209c5a76c1982fb6ddb325c45
description: A flow controls the sequence in which B2C Commerce executes job steps. Every job must contain at least one flow. Each flow must contain at least one step.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# B2C Commerce Job Flows

A flow controls the sequence in which B2C Commerce executes job steps. Every job must contain at least one flow. Each flow must contain at least one step.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

Sequential flows execute one after the other. Sibling flows execute in parallel. Combine sequential and parallel flows in a job.

For example, use sibling parallel flows to download catalog files, followed by a sequential flow that imports catalog files, followed by another set of sibling parallel flows that download price files, followed by another sequential flow that imports the price files. The job can finish with a sequential flow that reindexes and replicates to production.

In the Business Manager UI, sequential flows take up the width of the page (1) and execute in the order shown, from top to bottom. Sibling flows appear next to each other and run simultaneously as long as system resources are available (2).

![Job flows in the Business Manager UI, including the button to configure a step for a single sequential flow (1) and multiple sibling flows (2).](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_jobs_seq_para_flows.png)

If parallel execution isn't possible, for example, when multiple steps access the same resources at the same time, configure sibling flows to execute sequentially. Sequential sibling flows execute from left to right.

If system resources aren't available, B2C Commerce executes sibling flows sequentially. If a job step doesn't support parallel execution, B2C Commerce executes the sibling flows sequentially. For example, the ExecutePipeline system step that supports legacy pipelines is always executed sequentially to avoid database conflicts.

#### See Also

- [Where a B2C Commerce Job Flow Runs](https://help.salesforce.com/s/articleView?id=cc.b2c_scope.htm&release=264.0.0&type=5 "Each job flow has a scope: the organization, all storefront sites, specific storefront sites, or sites passed in when the job runs. Some job steps, such as CreateSitemap, can execute only in the context of a site. Other job steps, such as ExecuteDataReplication, can execute only in the context of the organization. If you try to assign a job step to a flow that has a scope the step doesn't support, the step shows an error.")
- [Configure B2C Commerce Jobs](https://help.salesforce.com/s/articleView?id=cc.b2c_creating_jobs.htm&release=264.0.0&type=5 "Create B2C Commerce jobs with the new job framework. Pipeline jobs from the earlier framework remain in Business Manager.")
- [Add Flows and Steps for B2C Commerce Jobs](https://help.salesforce.com/s/articleView?id=cc.b2c_add_job_flows_and_steps.htm&release=264.0.0&type=5 "B2C Commerce jobs run steps that execute various tasks. A flow controls the sequence in which B2C Commerce executes job steps.")
- [Legacy B2C Commerce Jobs](https://help.salesforce.com/s/articleView?id=cc.b2c_legacy_jobs.htm&release=264.0.0&type=5 "A legacy job runs a pipeline and is still available under Jobs (Deprecated). Use the new job framework to create and manage jobs.")
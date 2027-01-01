---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 513be2035a690d0c13eec3b8dc4d39ae4344f10c27d2abf4f52eeb1305f90172
title: Where a B2C Commerce Job Flow Runs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_scope.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_scope.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 828dbfbea1a18c45df360bbf9d7413401f526d96b7675697dbd2cad0ea5c8c9d
description: "Each job flow has a scope: the organization, all storefront sites, specific storefront sites, or sites passed in when the job runs. Some job steps, such as CreateSitemap, can execute only in the context of a site. Other job steps, such as ExecuteDataReplication, can execute only in the context of the organization. If you try to assign a job step to a flow that has a scope the step doesn't support, the step shows an error."
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Where a B2C Commerce Job Flow Runs

Each job flow has a scope: the organization, all storefront sites, specific storefront sites, or sites passed in when the job runs. Some job steps, such as CreateSitemap, can execute only in the context of a site. Other job steps, such as ExecuteDataReplication, can execute only in the context of the organization. If you try to assign a job step to a flow that has a scope the step doesn't support, the step shows an error.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

When you create a job flow, select one of the following scope options:

- **Organization**: Flow executes for the instance.
- **All Storefront Sites**: Flow executes on all storefront sites available at the time the job executes. Flow doesn’t execute on the Business Manager site or on sites that are being deleted.
- **Specific Sites**: Flow executes only on the storefront sites you select.
- **Site Parameter**: You can't run or schedule this flow in Business Manager. **Run Now** and the scheduling options are disabled. A developer passes the sites when the job runs, using the OCAPI Data API. B2C Commerce adds a SiteScope parameter with an empty value. The developer sets SiteScope to one or more sites, or to all storefront sites.

When you configure a sequential flow to run for more than one site, B2C Commerce executes the flow in parallel for the different sites, as long as there are enough system resources to accommodate parallel execution.

#### See Also

- [B2C Commerce Job Flows](https://help.salesforce.com/s/articleView?id=cc.b2c_job_flows.htm&release=264.0.0&type=5 "A flow controls the sequence in which B2C Commerce executes job steps. Every job must contain at least one flow. Each flow must contain at least one step.")
- [Configure B2C Commerce Jobs](https://help.salesforce.com/s/articleView?id=cc.b2c_creating_jobs.htm&release=264.0.0&type=5 "Create B2C Commerce jobs with the new job framework. Pipeline jobs from the earlier framework remain in Business Manager.")
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 65791c473337c9df99d55cf32421f4e0f0b15a13492d217abce92967d66e39df
title: Jobs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/b2c_20_6_jobs.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.b2c_20_6_jobs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 429e4b8abab42af8be886df5a043b3c080c9cbc09c8742061fe61e96182c8ff4
description: Review the new B2C Commerce Jobs feature in the 20.6 release.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Jobs

Review the new B2C Commerce Jobs feature in the 20.6 release.

- **[Jobs Automatically Resume After Unplanned Events](https://help.salesforce.com/s/articleView?id=commerce.b2c_20_6_w7571810_job_restart_la.htm&release=264.0.0&type=5)**  
    If an unplanned event, for example an app server crash, interrupts a job running on the new job framework, the job automatically resumes. The job step in progress during the interruption and all subsequent job steps are executed. If the B2C Commerce or custom code version changed since the job started, the job is restarted from the beginning. If you restarted the instance or if the app server is shut down as part of a maintenance operation, the job is not resumed or restarted.
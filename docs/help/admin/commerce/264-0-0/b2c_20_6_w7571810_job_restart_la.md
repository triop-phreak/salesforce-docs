---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 79c8b2d106c4e01a854fd0a20ee872a454869986eafeeaf0c67aff62c1a6fc16
title: Jobs Automatically Resume After Unplanned Events
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/b2c_20_6_w7571810_job_restart_la.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.b2c_20_6_w7571810_job_restart_la.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1f06232bfe461d4f2a8764fb350601c163601ce029fc471aabb4709e64945776
description: If an unplanned event, for example an app server crash, interrupts a job running on the new job framework, the job automatically resumes. The job step in progress during the interruption and all subsequent job steps are executed. If the B2C Commerce or custom code version changed since the job started, the job is restarted from the beginning. If you restarted the instance or if the app server is shut down as part of a maintenance operation, the job is not resumed or restarted.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Jobs Automatically Resume After Unplanned Events

If an unplanned event, for example an app server crash, interrupts a job running on the new job framework, the job automatically resumes. The job step in progress during the interruption and all subsequent job steps are executed. If the B2C Commerce or custom code version changed since the job started, the job is restarted from the beginning. If you restarted the instance or if the app server is shut down as part of a maintenance operation, the job is not resumed or restarted.
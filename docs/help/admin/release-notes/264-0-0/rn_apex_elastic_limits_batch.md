---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6949ece9b64f0307aa4d1739ade7234218d77bd65a8b1eb2cd8ddc30f5b6723d
title: Avoid Workflow Disruptions by Enabling Elastic Limits for Batch Jobs (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_apex_elastic_limits_batch.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_apex_elastic_limits_batch.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 11fc4574ad6c6ac3e39ee98550bd74ef4be9a86d088b31980b9fd046ee1c7d1a
description: The elastic limits beta feature is now available to Batch jobs in addition to future methods and Queueable jobs. Elastic limits helps prevent execution failures and limit exceptions when your org exceeds its standard rolling 24-hour asynchronous job limit. With this feature, you can continue to enqueue asynchronous jobs up to a higher elastic asynchronous job limit. If asynchronous jobs surpass the standard limit, the system throttles the processing rate of in-flight Batch jobs and limits new Batch jobs to 1 active job at a time.
products:
  - Cross Cloud
release: "264"
---
# Avoid Workflow Disruptions by Enabling Elastic Limits for Batch Jobs (Beta)

The elastic limits beta feature is now available to Batch jobs in addition to future methods and Queueable jobs. Elastic limits helps prevent execution failures and limit exceptions when your org exceeds its standard rolling 24-hour asynchronous job limit. With this feature, you can continue to enqueue asynchronous jobs up to a higher elastic asynchronous job limit. If asynchronous jobs surpass the standard limit, the system throttles the processing rate of in-flight Batch jobs and limits new Batch jobs to 1 active job at a time.

**Where:** This feature is available to orgs where the "Use elastic limits for asynchronous Apex jobs (beta)" setting is enabled. This feature is available in Lightning Experience and Salesforce Classic in Enterprise, Performance, Unlimited, and Developer editions.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_important.png)

Important Elastic Limits for Asynchronous Apex Jobs is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer’s sole discretion.

**How:** In Apex Settings, turn on "Use elastic limits for asynchronous Apex jobs (beta)". To view the org’s elastic limit, hover over the tooltip next to the setting. To check asynchronous job usage, use methods from the `OrgLimits` class.

![The “Use elastic limits for asynchronous Apex jobs (Beta)” setting on the Apex Settings page in Setup. The tooltip shows the elastic limit.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/rn_264_apex_elastic_limits_enabled.png)

To test how asynchronous jobs perform in elastic processing conditions, set the Asynchronous Apex job limit override for nonproduction orgs. See [Test Elastic Limits by Overriding the Asynchronous Apex Job Limit in Nonproduction Orgs](https://help.salesforce.com/s/articleView?id=release-notes.rn_apex_elastic_limits_test_nonprod.htm&release=264.0.0&type=5 "To test the behavior of asynchronous Apex jobs during elastic processing, override the standard 24-hour rolling asynchronous Apex job limit in a nonproduction org. A lower override value triggers elastic processing sooner, so you can see how asynchronous jobs behave before you turn on elastic limits in production.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_note.png)

Note A production org’s elastic limit equals its 24-hour rolling asynchronous Apex limit plus additional capacity. This additional capacity is now capped at either its licensed asynchronous Apex job limit or 2 million jobs, whichever is lower. Previously, this additional capacity was capped at 10 million jobs.

#### See Also

- [Test Elastic Limits by Overriding the Asynchronous Apex Job Limit in Nonproduction Orgs](https://help.salesforce.com/s/articleView?id=release-notes.rn_apex_elastic_limits_test_nonprod.htm&release=264.0.0&type=5 "To test the behavior of asynchronous Apex jobs during elastic processing, override the standard 24-hour rolling asynchronous Apex job limit in a nonproduction org. A lower override value triggers elastic processing sooner, so you can see how asynchronous jobs behave before you turn on elastic limits in production.")
- [_Apex Developer Guide_: Elastic Limits for Asynchronous Apex Jobs (Beta)](https://developer.salesforce.com/docs/atlas.en-us.264.0.apexcode.meta/apexcode/apex_limits_elastic_limits.htm)
- [_Apex Developer Guide_: Execution Governors and Limits](https://developer.salesforce.com/docs/atlas.en-us.264.0.apexcode.meta/apexcode/apex_gov_limits.htm)
- [_Apex Developer Guide_: Use Batch Apex](https://developer.salesforce.com/docs/atlas.en-us.264.0.apexcode.meta/apexcode/apex_batch_interface.htm)
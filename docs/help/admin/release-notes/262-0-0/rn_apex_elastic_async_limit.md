---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bcb61cb4998f45b35aa6613edc468ca12002b2150c1d905bd91eb2a5688c2ebe
title: Avoid Workflow Disruptions by Enabling Elastic Limits for Asynchronous Jobs (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_apex_elastic_async_limit.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_apex_elastic_async_limit.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 90cb8187c481f9556986b51860d8bd86a54d9303089c48ff80aefc79d9aa461a
description: Prevent abrupt execution failures and limit exceptions if your org exceeds its daily asynchronous job limit. You can now enqueue Queueable and future method jobs up to a new elastic limit, which is twice the size of your org’s licensed daily limit. Asynchronous jobs that surpass the licensed daily limit are processed at a throttled rate.
products:
  - Cross Cloud
release: "262"
---
# Avoid Workflow Disruptions by Enabling Elastic Limits for Asynchronous Jobs (Beta)

Prevent abrupt execution failures and limit exceptions if your org exceeds its daily asynchronous job limit. You can now enqueue Queueable and future method jobs up to a new elastic limit, which is twice the size of your org’s licensed daily limit. Asynchronous jobs that surpass the licensed daily limit are processed at a throttled rate.

**Where:** This feature is available only to demo and production orgs where the “Use elastic limits for asynchronous Apex jobs (Beta)” setting is enabled. The `DailyAsyncApexElasticExecutions` and the `DailyAsyncApexProcessed` OrgLimit instances are available in API version 67.0 and later. This feature is available in Lightning Experience and Salesforce Classic in Enterprise, Performance, Unlimited, and Developer editions.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/images/icon_important.png)

Important

Elastic Limits for Queueable Apex and Future Methods is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/?_ga=2.247987783.1372150065.1709219475-629000709.1639001992). Use of this pilot or beta service is at the Customer's sole discretion.

**How:** In Setup, in Apex Settings, turn on **Use elastic limits for asynchronous Apex jobs (Beta)**.

To check your asynchronous job usage against the daily and elastic limits, see the Apex Jobs page in Setup. A banner shows the number of asynchronous jobs processed in the past 24 hours, along with the org’s daily and elastic limits. It also indicates whether asynchronous processing is being throttled.

![The Percent of Asynchronous Apex Used banner on the Apex Jobs page when the org reaches its licensed daily limit.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/rn_262_apex_elastic_async_limits_over.png)

You can also check usage by using the [`System.OrgLimits.getMap()`](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_System_OrgLimits.htm) method to access the `DailyAsyncApexExecutions`, `DailyAsyncApexElasticExecutions`, and the `DailyAsyncApexProcessed` OrgLimit instances.

#### See Also

- [_Apex Developer Guide_: Execution Governors and Limits](https://developer.salesforce.com/docs/atlas.en-us.262.0.apexcode.meta/apexcode/apex_gov_limits.htm)
- [_Apex Developer Guide_: Queueable Apex](https://developer.salesforce.com/docs/atlas.en-us.262.0.apexcode.meta/apexcode/apex_queueing_jobs.htm)
- [_REST API Developer Guide_: Limits](https://developer.salesforce.com/docs/atlas.en-us.262.0.api_rest.meta/api_rest/resources_limits.htm)
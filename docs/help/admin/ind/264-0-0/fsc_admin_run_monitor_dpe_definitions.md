---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f31425a3220670d64936cd55a21392fce3fe9804cc70b8c93499a9a9fcd63be1
title: Run Data Processing Engine Definitions (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_run_monitor_dpe_definitions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_run_monitor_dpe_definitions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b73260837570549d71e4822f76acf2387bb2b11b5a4ac75326d399b1c8eee702
description: You can run Data Processing Engine definitions in many ways. For example, you can use a flow, REST API, or Apex trigger. Use Monitor Workflow Services to track the progress and status of a definition run.
products:
  - Financial Services
release: "264"
---
# Run Data Processing Engine Definitions (Managed Package)

You can run Data Processing Engine definitions in many ways. For example, you can use a flow, REST API, or Apex trigger. Use Monitor Workflow Services to track the progress and status of a definition run.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/fsc_managedpackage_icon.png) _This is a Financial Services Cloud managed package feature._

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note Data Processing Engine isn't available in Government Cloud and Government Cloud Plus.

- **[Use an Autolaunched Flow to Run a Data Processing Engine Definition (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_run_dpe_autolaunched_flow.htm&release=264.0.0&type=5)**  
    Associate a Data Processing Engine definition with an autolaunched flow. Then run the flow manually or invoke it by Apex, processes, or REST API. You can clone and use the provided Data Processing Sample flow or create a flow according to your requirements.
- **[Use a Schedule-Triggered Flow to Run a Data Processing Engine Definition (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_run_dpe_schedule_triggered_flow.htm&release=264.0.0&type=5)**  
    Associate a Data Processing Engine definition with a schedule-triggered flow. Then specify the date, time, and frequency to run the flow. You can clone and use the provided Schedulable Data Processing Sample flow or create a flow according to your requirements.
- **[Use REST API or Apex Trigger to Run a Data Processing Engine Definitions (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_run_dpe_using_rest_apex.htm&release=264.0.0&type=5)**  
    You can run Data Processing Engine definitions using REST API or Apex triggers.

#### See Also

- [_Salesforce Help_: Monitor Your Data Processing Engine Definitions](https://help.salesforce.com/articleView?id=task_data_processing_engine_monitor.htm&language=en_US)
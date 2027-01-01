---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7cd3f35f2f8a25fcae497e7ec7598519971445ba1b0c64573105b41595f11c2d
title: Load Generation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/scale_test_load_generation.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.scale_test_load_generation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9b2a7795f35147c2209a8c29438a1109cf925f342f5356db97b921e977d4c380
description: Book a scale test slot, run the full-scale load test, and analyze results to identify performance issues before they affect production.
products:
  - Cross Cloud
release: "264"
---
# Load Generation

Book a scale test slot, run the full-scale load test, and analyze results to identify performance issues before they affect production.

Complete at least one trial run with **Available** status within the last 15 days and note your scaling factor from the trial run results. For Playwright workloads, record your UI journey using Test Script Recorder before importing it as a workload.

A booked scale test runs full-volume JMeter or Playwright traffic against your org to identify governor limit violations, measure response times, and compare sandbox behavior against your production baseline.

1. Book your scale test.
    1. Go to **Test Scheduler** and click **New Booking**.
    2. Review the booking requirements and click **I Acknowledge**.
    3. Enter your trial run date, scaling factor, test dates, and test name, then click **Submit**.
2. Run and monitor your test.
    1. When your slot is active, go to **Test Execution**. On the **Test Runs** tab, select your workload, enter a test name, and click **Run**.
    2. Click **View** under **Live Test** to monitor real-time metrics. Use **Suspend**, **Restart**, or **Terminate** to manage individual tasks during the run.
    3. When the test is complete, click **Create Report**. Enter a name and time range.
3. Analyze the report results.
    1. Review summary metrics: total logged-in users, average RPS, governor limit hits, and org throttle status.
    2. Check the **Governor Limit Hits** table for exceptions such as too many SOQL queries and resolve them before scheduling a larger test.
    3. Review **Apex Performance** for CPU and DB time distribution by entry point. Visit ApexGuru in Scale Center for optimization guidance.

![Load Generation Phases](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-scalability-264-0-0-production-enus/7543b2bc-1753-49b0-8996-dad7a2fdf4ee/images/icon_example.png)

Load Generation Phases

 
| Phase | Description |
| --- | --- |
| Phase 1: Test Environment Setup | Record your UI journey with Test Script Recorder (Playwright) or prepare your JMeter scripts. Run trial runs to validate accuracy and calculate target RPS. |
| Phase 2: Book Your Scale Test | Reserve a production-like sandbox slot, acknowledge booking policies, and confirm your scaling factor, target RPS, and test dates. |
| Phase 3: Test Execution and Analysis | Run your workload, monitor live JMeter and Playwright metrics, generate a report, and review governor limit hits, RPS projections, and Apex performance. |

- **[Record and Run UI Journeys with Test Script Recorder](https://help.salesforce.com/s/articleView?id=xcloud.scale_test_script_recorder.htm&release=264.0.0&type=5)**  
    Use Test Script Recorder to capture Salesforce UI journeys as Playwright scripts and run them as single or bulk sessions.
- **[Load Generation Limits and Guardrails](https://help.salesforce.com/s/articleView?id=xcloud.scale_test_load_generation_limits.htm&release=264.0.0&type=5)**  
    Review execution limits and infrastructure guardrails for the Load Generation feature in Scale Test.
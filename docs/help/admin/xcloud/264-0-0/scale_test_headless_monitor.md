---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 93fdeda84cd2e9369e40e0b987bc64e8a3f5700b032a98198a6003a6729840eb
title: Use Scale Test Headless Access to Monitor a Live Test
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/scale_test_headless_monitor.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.scale_test_headless_monitor.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c585bb4807c58f9252cb9aa60f3a0c2401b8cdd35224016709a37b5ee895fd20
description: Monitor a running Scale Test from your terminal, IDE, Slack, or AI agent without opening the Scale Test app.
products:
  - Cross Cloud
release: "264"
---
# Use Scale Test Headless Access to Monitor a Live Test

Monitor a running Scale Test from your terminal, IDE, Slack, or AI agent without opening the Scale Test app.

- A Scale Test license and a booked test day.
- The `ScaleTestingServiceStandardUserPS` or `ScaleTestingServiceAdvancedUserPS` permission set assigned to your user.
- A Full Copy Sandbox on Hyperforce.

Headless access lets you monitor a live Scale Test through APIs, Model Context Protocol (MCP) servers, and agent skills. Agentforce for Scale is the primary connection. External AI clients also work. Headless access uses the same permissions, entitlements, and guardrails as the Scale Test app.

During your test, use headless access to confirm the load matches your target, check for spikes or drops, and generate a test health report at a checkpoint. After your test, list and get reports to share with your team. For deeper analysis, open the results in Scale Center.

Scale Test stores live monitoring data for 30 days.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-scalability-264-0-0-production-enus/7543b2bc-1753-49b0-8996-dad7a2fdf4ee/images/icon_note.png)

Note Headless access supports live Scale Test monitoring. Use the Scale Test app for booking, load generation, trial runs, and script management.

1. Authenticate to your org.
2. Install the Salesforce skill library.
    
    [Review the AIforce overview](https://help.salesforce.com/s/articleView?id=platform.aif_welcome.htm&type=5&language=en_US) to understand the Headless Toolkit, including MCP servers and the Salesforce skill library.
3. Connect your client.
4. Confirm the connection by asking the agent to list your Scale Test entitlement.

![What You Can Do](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-scalability-264-0-0-production-enus/7543b2bc-1753-49b0-8996-dad7a2fdf4ee/images/icon_example.png)

What You Can Do

  
| Capability | What you get | Example request |
| --- | --- | --- |
| RPS trend analysis | The requests-per-second trend of the live test, compared with your booked or target RPS. | Show the Requests Per Second (RPS) trend for my running Scale Test. |
| Spike and drop detection | Sudden increases or decreases in load during the run, with the time they occurred. | Did my test have any spikes or drops in the last hour? |
| Generate a test health report | A live-load test health report for a running test. | Generate a test health report for my current test. |
| List test health reports | The test health reports available for your org. | List my test health reports. |
| Get a test health report | The contents of one report. | Open the latest test health report. |
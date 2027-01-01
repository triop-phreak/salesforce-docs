---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d5643717f09f14738258e5799875dd91c8983a0d8e2a197306835c7732a5781f
title: Load Generation Limits and Guardrails
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/scale_test_load_generation_limits.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.scale_test_load_generation_limits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c880df96ff3c44314ab3f92e2a30dde1bc003a248ffde4876d4f400b00232b31
description: Review execution limits and infrastructure guardrails for the Load Generation feature in Scale Test.
products:
  - Cross Cloud
release: "264"
---
# Load Generation Limits and Guardrails

Review execution limits and infrastructure guardrails for the Load Generation feature in Scale Test.

## Capacity and Execution Limits

   
| Scope | Parameter | Limit | Notes |
| --- | --- | --- | --- |
| Per scale test run | Max tasks | 30 | Applies to JMeter and Playwright tasks equally. |
| Across all runs | Max concurrent users | 4000 | Playwright only. Applies across all tasks running simultaneously in a booked window. |
| Across all concurrent runs per org | Max parallel tasks | 100 |   |
| Outside a booked scale test window | Max scripts | 5 | Granted by exception. Applies to test runs outside the booked calendar window. |
| Outside a booked scale test window | Max Requests per Second (RPS) | 20 | For script validation only. |

## Booking and Parameter Enforcement

- Book scale test days only in the same sandbox where you plan to test.
- The parameters you submit when booking are final. Your actual test must match the booking inputs, including RPS and the maximum number of user logins per minute. Inputs that exceed these values are rejected.

## Resource and Network Guardrails

- **Per-task RPS monitoring**: Each task is monitored independently to prevent a single high-load task from affecting others running concurrently.
- **Per-task concurrent user monitoring**: Concurrent users are capped at the task level, which is especially important for Playwright runs that use more memory per user.
- **Outbound IP allowlisting**: Backend access requires an outbound IP allowlist configured at the workflow level before you run a test.
- **Endpoint security**: Add external backends by providing an IP address or hostname through the admin UI. Restricting access to My Domain only is no longer supported.

## Load Generation Engine Behavior

- **JMeter** handles thread-based API load. Guardrails focus on RPS thresholds and connection pooling.
- **Playwright** runs one browser instance per virtual user. Concurrent user limits per task are enforced strictly to prevent out-of-memory errors.
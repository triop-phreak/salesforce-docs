---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2d1df5c55ca2a32aedad54df02603cab5efb4796a9a7a05b904498f56a767fc7
title: Monitor Flow Performance Right on the Canvas
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_automate_flow_embedded_analytics.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_embedded_analytics.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3668b5c85494dfa0ddb46a17b5e3c7006eee39dec479f5333463c73338851ced
description: View flow performance data directly on the Flow Builder canvas to identify performance bottlenecks without relying on logs or external reporting tools. Previously, on-canvas insights were available only for flows triggered by Data 360. Embedded analytics aren't available for screen flows or Flow Orchestration.
products:
  - Cross Cloud
release: "264"
---
# Monitor Flow Performance Right on the Canvas

View flow performance data directly on the Flow Builder canvas to identify performance bottlenecks without relying on logs or external reporting tools. Previously, on-canvas insights were available only for flows triggered by Data 360. Embedded analytics aren't available for screen flows or Flow Orchestration.

**Where:** This change applies to Lightning Experience in Essentials, Pro Suite, Professional, Enterprise, Performance, Unlimited, and Developer editions.

**How:** In Setup, go to **Process Automation Settings** and select **Log occurrences for all flow executions**. In Flow Builder, open an active or previously run inactive flow to see aggregated run data on supported canvas elements. Click an element and select the **Analytics** tab for detailed metrics, including average duration, total runs, and run status. Start and End elements don't support analytics.

![The Analytics tab on a Get Records element.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/automate/rn_automate_flow_embedded_analytics.png)
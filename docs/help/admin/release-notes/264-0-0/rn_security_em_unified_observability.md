---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8d0c3ae2f1acd5f441bc7084b0a344d494cc0c7b9439dc7f543ec957bc7da533
title: Track Agent Activity with Unified Observability
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_security_em_unified_observability.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_security_em_unified_observability.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ef11441d9cfce8db27980836a409eb48276f6b9d7051552ee1a30702ce1c6600
description: Centralize agent trace data collection and review by using the new Agent Observability Setup page. Instead of configuring each service individually, admins can select a Data Cloud data space for trace storage and turn on observability across the org with a single toggle.
products:
  - Cross Cloud
release: "264"
---
# Track Agent Activity with Unified Observability

Centralize agent trace data collection and review by using the new Agent Observability Setup page. Instead of configuring each service individually, admins can select a Data Cloud data space for trace storage and turn on observability across the org with a single toggle.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions with Agentforce and Data Cloud enabled.

**When:** This feature is available on a rolling basis in December 2026, reaching most production environments by midmonth.

**Who:** This change is available to users with the Event Monitoring or Salesforce Shield license.

**How:** From Setup, in the Quick Find box, enter Agent Observability, and then select Agent Observability.

## Large Spans Can Be Missing from Traces

Spans larger than 300 KB can fail to record in Unified Observability. This occurs when an operation sends or returns a large volume of data, such as a query that returns many records or fields. When the system drops a span, that step doesn’t appear in the trace.
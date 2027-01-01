---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6945c8f7e85eacb306ea4ce6b50ce19dc9e7d1085181930e4534d53a9bc6977f
title: See More of What Your Agents Do with Four Newly Traced Services
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_security_em_unified_observability_services.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_security_em_unified_observability_services.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d8767df782cc3d0cf225250c1da0e3fcc3dca1b7a66c88c8e9ef5f94acdaabd3
description: "Gain deeper visibility into agent interactions by tracking spans across four newly supported services: additional Apex entry points, record-triggered flows, Metadata API calls, and Tooling API calls. Spans from these services appear alongside the rest of an agent's trace, allowing you to follow an entire interaction from start to finish."
products:
  - Cross Cloud
release: "264"
---
# See More of What Your Agents Do with Four Newly Traced Services

Gain deeper visibility into agent interactions by tracking spans across four newly supported services: additional Apex entry points, record-triggered flows, Metadata API calls, and Tooling API calls. Spans from these services appear alongside the rest of an agent's trace, allowing you to follow an entire interaction from start to finish.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions with Agentforce and Data Cloud enabled.

**When:** This change is available starting in December 2026.

**Who:** This change is available to users with the Event Monitoring or Salesforce Shield license.

**How:** After Agent Observability is enabled in Setup, trace spans for these services are collected automatically alongside your existing trace data.

## The Supported Services

Agent traces now include spans from these services:

- **Apex Entry Points:** Expanding beyond invocable actions, spans are now recorded for the following Apex executions:
    - ANONYMOUS
    - INVOCABLE\_ACTION
    - RUNTEST\_SYNC
    - QUICK\_ACTION
    - REST
    - RUN\_INTEGRATION\_TESTS
    - SOAP
    - SYNCHRONOUS
- **Record-Triggered Flows:** Spans are now captured for record-triggered flow executions.
- **Metadata API:** Spans are now recorded for Metadata API calls triggered by your agents.
- **Tooling API:** Spans are now recorded for Tooling API calls triggered by your agents.
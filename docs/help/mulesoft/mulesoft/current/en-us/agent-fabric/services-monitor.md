---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: a737471b95aa2f3e5f8a545e224d55641a251473a52de77f283738c4f6d51a99
title: Monitor Services in Your Portfolio
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/agent-fabric/services-monitor.md
canonical_url: https://docs.mulesoft.com/agent-fabric/services-monitor
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 257cbf60454ac1879b3864bc7e41ccc5d687091ce40983172567309c6c498a60
description: MuleSoft Documentation Site
products:
  - Agent Fabric
latest: true
---
---
product: Agent Fabric
keywords: service monitoring, monitoring signals, access monitoring, mulesoft services, monitoring use cases, api monitoring
---

# Monitor Services in Your Portfolio

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Monitoring helps you see whether the services in your portfolio—and the paths that carry their
traffic—are healthy, performant, and stable over time. You work from service context (what a single
API, agent, MCP server, Model proxy, or gateway is doing) and, when your administrator enables it,
from broader observability surfaces that sit alongside **Portfolio** and **Governance**.

> [!NOTE] Automate service monitoring using the MuleSoft MCP Platform Server. For details, see
> [fetch\_monitoring\_overview](https://docs.mulesoft.com/mulesoft-mcp-server/reference-mcp-tools-platform#fetch-monitoring-overview)
> and related Monitoring and Observability tools in the MuleSoft MCP Platform Server Tool Reference.

Watch this video to see how to monitor service health:

![](https://play.vidyard.com/T3gwcM44w5qpN5ze6WUwoK.jpg)

## Before You Begin

Before getting started, make sure you have:

- An Anypoint Platform account.

- Any of these permissions:

  - Anypoint Monitoring: Monitoring Viewer

  - Anypoint Monitoring: Monitoring Administrator

  For more information, see [Agent Fabric Permissions](https://docs.mulesoft.com/agent-fabric/get-started#permissions).

## Monitoring Use Cases

- Spot regressions early.

  Compare latency, errors, and throughput (or equivalent signals the system exposes for your
  integration type) against what you expect after a release or policy change.

- Triage incidents.

  Correlate spikes or failures on a service with recent deployments, instances, or gateway paths
  your team manages.

- Support capacity and cost conversations.

  Use sustained load or usage patterns as inputs when you tune scaling, routing, or token-related
  spend with your platform owners.

Exact metrics depend on how the service is hosted, which gateway or runtime path applies, and which
observability backend your organization has connected.

## Access Monitoring

Monitoring appears in these areas of the experience:

- **Home** — Your entry path sometimes highlights alerts or shortcuts back into **Portfolio** or
  **Observability**; use whatever your organization configured after sign-in.

- **Portfolio** and service detail — Open a catalog entry and use the **Monitoring** tab on the
  service (and, where the product exposes it, on instances) to read metrics scoped to that service.
  This is where you typically go when checking whether a specific API or agent is degrading.

- **Observability** — When your tenant includes it, **Observability** aggregates dashboards,
  reports, or notifications to compare service-level signals with organization-wide views your
  administrator configured. Use filters to narrow to the service, environment, or route you’re
  investigating.

Navigation labels can vary by catalog, enabled features, and release.

## Monitoring Signals

The system emphasizes runtime health for managed integration paths—for example latency, error rates,
and request volume when the new experience surfaces Omni Gateway data for routes your team operates
under policy. Not every catalog type exposes the same charts; some services show richer series only
after you complete instance setup or connect the observability backend your administrator approved.

If a tab is missing, confirm with your administrator that monitoring data is flowing for that
environment and that your account has the right permissions.

## See Also

- [Agent Fabric Overview](https://docs.mulesoft.com/agent-fabric/)

- [Get Started with Agent Fabric](https://docs.mulesoft.com/agent-fabric/get-started)

- [View Service Details in the Portfolio](https://docs.mulesoft.com/agent-fabric/services-view-details)

- [Add Services to Your Portfolio](https://docs.mulesoft.com/agent-fabric/services-add-to-portfolio)

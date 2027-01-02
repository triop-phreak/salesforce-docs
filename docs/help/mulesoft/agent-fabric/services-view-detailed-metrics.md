---
product: Agent Fabric
keywords: detailed metrics, service metrics, monitoring, metrics best practices, experience services, performance monitoring
---

# View Detailed Metrics for Your Services

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Detailed metrics go beyond high-level status to show time series, breakdowns, and dimensions your
observability stack forwards into the enhanced experience. Use them to debug incidents, validate
policy changes, and compare behavior across instances or environments.

Available metric time series depend on the gateway or runtime path, whether the deployment is
managed through Omni Gateway, and what your organization connected under **Platform** and
**Observability**.

> [!NOTE] Automate detailed metrics retrieval using the MuleSoft MCP Platform Server. For details,
> see
> [fetch\_monitoring\_instance](../mulesoft-mcp-server/reference-mcp-tools-platform#fetch-monitoring-instance)
> in the MuleSoft MCP Platform Server Tool Reference.

## Before You Begin

Before getting started, make sure you have:

- An Anypoint Platform account.

- Any of these permissions:

  - Anypoint Monitoring: Monitoring Viewer

  - Anypoint Monitoring: Monitoring Administrator

  For more information, see [Agent Fabric Permissions](get-started#permissions).

## Open Detailed Views

- From **Portfolio**, open a service and go to the **Monitoring** tab for charts scoped to that
  service or instance when the product exposes them.

- From **Observability**, open dashboards or explorers your administrator pinned for the
  organization.

If you need a metric that doesn’t appear, ask your platform team whether the integration or
retention policy supports it.

## Metrics Best Practices

- Baseline after changes

  Capture before-and-after windows when you deploy instances or change policies so you can attribute
  shifts.

- Align with alerts

  Pair detailed charts with [alert notifications](alerts-configure-notifications) so on-call
  engineers go to the right place.

- Respect data boundaries

  Some dimensions might be redacted or aggregated for privacy. Follow your organization’s
  data-handling standards.

## See Also

- [Monitor Services in Your Portfolio](services-monitor)

- [Configure Notifications for Alerts](alerts-configure-notifications)

- [View Service Details in the Portfolio](services-view-details)

- [Agent Fabric Overview](./)

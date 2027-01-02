---
product: Agent Fabric
keywords: cross-gateway conformance, provider conformance, governance monitoring, compliance tracking, multi-gateway governance
---

# Monitor Cross-Gateway Conformance

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

After creating governance strategies that target multiple gateway platforms or third-party
providers, monitor conformance across your entire API ecosystem through a unified dashboard. The
conformance summary shows conformance status for APIs hosted on Anypoint Platform gateways and
connected third-party providers.

## Before You Begin

Before monitoring cross-gateway conformance:

- [Connect to one or more third-party providers](services-view-details) to enable cross-gateway
  governance.

- [Create a governance strategy](governance-create-strategy) that evaluates the APIs you want to
  monitor.

- Verify that the strategy is active and has evaluated the targeted APIs.

## View Cross-Gateway Conformance

1.  Log in and go to **Governance** > **Governance Strategies**.

2.  Select an active strategy. The strategy opens on the **Configuration** tab, which shows the
    scope and rules.

3.  Select the **Governed Services** tab to view conformance results.

The **Governed Services** tab displays:

- A **Conformance** summary: the total number of governed services, broken down into **Conformant**,
  **Nonconformant**, and **Pending**.

- An **Identified Issues** summary: counts of violations, warnings, and info-level findings.

- A table of governed services with **Service**, **Type**, **Provider**, and **Conformance**
  columns. The **Provider** column shows which platform hosts each API.

## Filter by Specific Provider

To focus on conformance for a specific provider:

1.  On the **Governed Services** tab, locate the **Any provider** filter.

2.  Select a provider from the list.

The list updates to show only APIs hosted on the selected provider.

Use this filter to:

- Compare conformance across providers.

- Identify provider-specific conformance gaps.

- Focus on a subset of your multi-gateway environment during reviews or audits.

## See Also

- [Create Governance Strategies](governance-create-strategy)

- [View Service Details in the Portfolio](services-view-details)

- [Govern Third-Party Provider APIs](governance-govern-third-party-apis)

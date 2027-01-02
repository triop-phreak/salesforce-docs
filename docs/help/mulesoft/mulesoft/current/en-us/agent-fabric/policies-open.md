---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 92406cd8a8df62b5674d8e3f4fb77fc8fdce1c6d976ea285ba7ef7e0237a8b38
title: Open Policies
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/agent-fabric/policies-open.md
canonical_url: https://docs.mulesoft.com/agent-fabric/policies-open
source_site: docs.mulesoft.com
content_type: documentation
content_hash: f8729f1b7cef349d37506af4d26785b0d3056d871c549920eedfff34e53343b6
description: MuleSoft Documentation Site
products:
  - Agent Fabric
latest: true
---
---
product: Agent Fabric
keywords: open policies, canonical policies, policy library, multi-provider policies, apigee, azure api management, kong, anypoint platform
---

# Open Policies

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

An open policy is a provider-agnostic authoring experience. You configure one policy once, and
MuleSoft translates it into each provider’s native policy and applies it across the instances you
select, even a mix of Google Apigee, Azure API Management, Kong Gateway, Amazon API Gateway, and
Omni instances at the same time. In the UI, open policies carry an **Open** badge, indicating that
they work across all gateways.

You apply open policies from the **Policy Library**, which walks you through four steps: **Select
Policy**, **Configure Policy**, **Select Instances**, and **Review & Apply**.

> [!NOTE] Automate open policy application using the MuleSoft MCP Platform Server. For details, see
> [apply\_universal\_policy](https://docs.mulesoft.com/mulesoft-mcp-server/reference-mcp-tools-platform#apply-universal-policy)
> in the MuleSoft MCP Platform Server Tool Reference.

## Open Use Cases

There are six open use cases. Each maps to a specific native policy per provider. See
[Supported Policies and Native Equivalents](https://docs.mulesoft.com/agent-fabric/policies-provider-reference#supported-policies-and-native-equivalents):

- API Key Enforcement

- CORS (Cross-Origin Resource Sharing)

- Header Injection

- Header Removal

- IP Allowlist

- JWT Validation

Header Manipulation is split into two separate policies: Header Injection and Header Removal. These
are the primary policies you can create and edit across providers. Open policies also support
several additional native Kong policies. See
[Supported Policies and Native Equivalents](https://docs.mulesoft.com/agent-fabric/policies-provider-reference#supported-policies-and-native-equivalents).
Other recognized policies are view-only. See
[Policy Edit Restrictions](https://docs.mulesoft.com/agent-fabric/policies-apply-manage#policy-edit-restrictions).

## Open Is a Creation Experience

Use an open policy to implement a use case across multiple native gateways from a single starting
point. Only native policies remain on each provider. No separate open object exists, so you can’t
edit or remove it.

After creation, the resulting native policies behave like any other native policy on each provider.
From the **Policies** tab, you can edit, remove, enable, or disable them where the provider supports
those actions. There is no open object to manage separately.

## Confirming What Happened

Because open is only a creation experience, there is no dedicated open activity view. To see the
outcome on each target, open that instance’s **Activity log** tab. Open applies appear there with
the **Open** action type. See [Track Policy Operations in the Activity Log](https://docs.mulesoft.com/agent-fabric/policies-activity-log).

> [!NOTE] When an open policy targets Omni instances, there is currently no Activity log record for
> those targets, so there’s no in-product way to confirm the outcome on Omni targets. This is a
> known limitation. For external providers (Apigee, Azure, Kong, and Amazon API Gateway), you can
> follow the outcome in each instance’s **Activity log**.

## Open Policies vs. Automated Policies vs. Controls

These three are easy to confuse. Use this comparison to choose the right tool:

<table><colgroup><col> <col> <col> <col></colgroup><thead><tr><th></th><th>Open Policies</th><th>Automated Policies</th><th>Controls</th></tr></thead><tbody><tr><td><p>What it is</p></td><td><p>A create-only authoring experience: configure once, applied as each provider’s native policy across many instances, including external providers.</p></td><td><p>Policies that auto-attach to any API matching a set of criteria (runtime, technology, environment, and so on), applied by rule, not to one hand-picked target.</p></td><td><p>Reporting and compliance only: conformance reports for an API or instance. Doesn’t apply policies.</p></td></tr><tr><td><p>Lifecycle</p></td><td><p>None after creation. There’s no open object to edit or delete.</p></td><td><p>Fully managed: create, edit, delete, and coverage changes as APIs come in and out of scope.</p></td><td><p>Read-only reports.</p></td></tr><tr><td><p>Scope</p></td><td><p>Multi-provider, applied to the instances you select, including external providers like Apigee, Azure, Kong, and Amazon API Gateway.</p></td><td><p>Native to Omni and Mule, applied automatically by matching rules.</p></td><td><p>Across APIs and instances.</p></td></tr></tbody></table>

For automated policies and governance strategies, see
[Work with Governance Strategies](https://docs.mulesoft.com/agent-fabric/governance-work-with-strategies).

## See Also

- [Manage Policies on Gateway Providers](https://docs.mulesoft.com/agent-fabric/policies-overview)

- [Apply and Manage Policies](https://docs.mulesoft.com/agent-fabric/policies-apply-manage)

- [Track Policy Operations in the Activity Log](https://docs.mulesoft.com/agent-fabric/policies-activity-log)

- [Provider Support and Limitations for Policies](https://docs.mulesoft.com/agent-fabric/policies-provider-reference)

- [Work with Governance Strategies](https://docs.mulesoft.com/agent-fabric/governance-work-with-strategies)

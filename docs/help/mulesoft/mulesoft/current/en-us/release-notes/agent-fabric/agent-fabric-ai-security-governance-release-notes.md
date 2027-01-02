---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 2c52298749f87e176b3c79cec49ea801710cdc6406481995f7f94f7158965fc6
title: "Agent Fabric: AI Security and Governance Features Release Notes"
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/agent-fabric/agent-fabric-ai-security-governance-release-notes.md
canonical_url: https://docs.mulesoft.com/release-notes/agent-fabric/agent-fabric-ai-security-governance-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 33d4f72620c8cfd3003c38aa775379ab535bfffb9c5c4592f372c57b2e3a6f89
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
---

# Agent Fabric: AI Security and Governance Features Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

These release notes describe new and changed Agent Fabric features for MCP governance, AI governance
and guardrails, gateway federation, open policies and governance strategies, secret vault
integration, the agent kill switch, shadow API and MCP server discovery with Akamai API Security,
trusted agent identity, permissions, Omni Gateway, LLM Gateway and Model Proxy, Policy Development
Kit, and Agent Visualizer.

To see fixed issues and the full release history, see
[Agent Fabric Release Notes](https://docs.mulesoft.com/release-notes/agent-fabric/agent-fabric-release-notes).

## December 4, 2026

- You can now check automated policies for compatible implementation updates and apply them without
  recreating the policy configuration. Select **Check for implementation updates** from the
  **Actions** menu of an automated policy or from its row menu in the **Policies** list to see the
  available implementations, including their version, runtime compatibility, and release notes.

  For more information, see
  [Manage Governance Strategies](https://docs.mulesoft.com/agent-fabric/governance-manage-strategies).

- When you create an automated policy that conflicts with policies applied at the API level, a
  confirmation dialog now lists the conflicting instances. To override the API-level policies,
  select the acknowledgment checkbox and confirm. If you cancel, your draft is kept.

- Model proxy detail pages now load faster.

- The **Open flow** label now reads **Open Policies**.

- Third-party libraries are upgraded to address reported security vulnerabilities.

## November 9, 2026

- You can now apply open policies to AWS API Gateway instances from the Policy Library, together
  with Omni Gateway, Apigee, Azure API Management, and Kong instances. Supported policies on AWS are
  IP Allowlist, CORS, and header injection. Your AWS scanner connection needs write access to API
  Gateway.

  For more information, see [Open Policies](https://docs.mulesoft.com/agent-fabric/policies-open) and
  [Provider Support and Limitations for Policies](https://docs.mulesoft.com/agent-fabric/policies-provider-reference#aws-specific-behavior).

- The **Scope** step of the governance strategy **Create Policy** wizard now includes a **Show
  selected items** toggle, so you can review only the APIs and instances you selected without
  changing your selection.

- The **Apply Policy** configuration page now shows the name of the page you came from in the back
  link.

## October 22, 2026

- You can now monitor traffic through Omni Gateway by applying the Akamai API Security (Omni
  Gateway) policy to your API instances. This traffic includes:

  - Internal traffic between services (east-west traffic).

  - External traffic to endpoints you can’t register at the Akamai edge, such as MuleSoft-managed
    CloudHub endpoints.

    For more information, see
    [Monitor Traffic Through Omni Gateway](https://docs.mulesoft.com/agent-fabric/akamai-risk-correlation#monitor-traffic-through-omni-gateway).

- The **Review** step of the governance strategy **Create Policy** wizard now tells you when a
  policy supports more granular scopes, which you can select in the instance-level policy
  experience.

- Third-party libraries are upgraded to address reported security vulnerabilities.

## October 14, 2026

- You can now apply open policies at the path, operation, or HTTP method level for providers that
  require a finer scope than the API instance, such as Amazon API Gateway. When an open policy maps
  to more than one native policy, the **Review** step tells you, and the policy list shows the path
  or operation that each policy applies to.

- You can now publish a custom LLM provider to Anypoint Exchange as an `llm-metadata.json`
  classifier asset and select it as the provider for a model proxy route.

  For more information, see
  [Publishing Custom LLM Providers to Anypoint Exchange](https://docs.mulesoft.com/agent-fabric/model-proxy-publish-custom-llm-metadata).

- You can now customize a ruleset in a governance profile by setting a rule’s severity to
  **violation**, **warning**, or **info**. Customized rulesets still get updates from the ruleset
  author. You can’t edit a profile that has customizations in the original Governance console.

  For more information, see
  [Applying Rulesets to Identified APIs](https://docs.mulesoft.com/api-governance/create-profiles#customize-rule-severity).

- You can now add Anypoint custom and out-of-the-box rulesets next to embedded rulesets in the same
  governance strategy. The **Create Policy** wizard doesn’t list every Anypoint ruleset yet.

  For more information, see
  [Configure Controls or Policies](https://docs.mulesoft.com/agent-fabric/governance-create-strategy#configure-controls-or-policies).

- Policy configuration forms now support conditional fields and mutually exclusive configuration
  options, such as the signing key length in JWT Validation and the JWKS source in Apigee Verify
  JWT.

- The **Configure Policy** step of the governance strategy **Create Policy** wizard now shows the
  providers that support the selected open policy.

- Policy validation errors now appear in Spanish when the UI language is Spanish.

- The **Session Token** field is now available for Amazon Bedrock routes in dynamic mode, so callers
  that use short-lived AWS credentials can route requests through a model proxy.

- Instance detail, gateway, and policy template pages load faster.

- Universal policies are renamed to open policies, and the **Omni & MuleSoft** badge for advanced
  policies is renamed to **Omni & Mule Gateway**.

- The **Policies** tab and activity log no longer appear for MCP server and agent instances that are
  managed by third-party gateways, such as Azure API Management or Amazon API Gateway, because
  applying policies isn’t supported for these providers. Previously, the tab showed an **Apply
  Policy** button that returned an error.

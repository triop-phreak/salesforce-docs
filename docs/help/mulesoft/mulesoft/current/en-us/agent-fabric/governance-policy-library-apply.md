---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: c37183662334c5cd2e4e86cba237810b54dbcb4d2f6709c700a2ae5c82ff61f6
title: Apply Open Policies
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/agent-fabric/governance-policy-library-apply.md
canonical_url: https://docs.mulesoft.com/agent-fabric/governance-policy-library-apply
source_site: docs.mulesoft.com
content_type: documentation
content_hash: ec26cd45c04025838690d7292421ad5878d2aeff297a87987e9f07973ff12de8
description: MuleSoft Documentation Site
products:
  - Agent Fabric
latest: true
---
---
product: Agent Fabric
keywords: policy library, open policies, canonical policies, governance policies, apply policy, policy catalog
---

# Apply Open Policies

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Governance provides two entry points for applying **open policies**: the **Apply Policy** flow on
the Governance Strategies page, and the **Policy Library** on an individual API instance. An open
policy expresses a policy once and applies it as the correct vendor-native policy on each supported
gateway, so you can enforce consistent controls across MuleSoft, Google Apigee, Kong Gateway, and
Azure API Management without authoring a policy per gateway.

This topic covers both entry points and the apply flow. For the full open policy model, the apply
and management workflow, activity tracking, and per-provider support, see
[Manage Policies on Gateway Providers](https://docs.mulesoft.com/agent-fabric/policies-overview) and [Open Policies](https://docs.mulesoft.com/agent-fabric/policies-open).

## Before You Begin

Before getting started, make sure you have:

- An Anypoint Platform account.

- Any of these permissions:

  - API Governance: Governance Administrator

  - API Manager: Manage Policies

- The Organization Administrator role, required to load the open policy catalog, open a policy
  configuration form, and apply an open policy. Without this role, the catalog is empty or those
  actions fail.

  For more information, see [Agent Fabric Permissions](https://docs.mulesoft.com/agent-fabric/get-started#permissions).

- API instances registered in the portfolio on a supported gateway.

> [!NOTE] Policy write actions respect your permissions. If you don’t have permission for an action,
> that action is unavailable and the experience explains that the action isn’t permitted. If the
> platform can’t verify your permissions for an instance, the actions remain available and the
> gateway enforces authorization when you submit the request. See
> [Apply and Manage Policies](https://docs.mulesoft.com/agent-fabric/policies-apply-manage).

## Browse Open Policies

You can start applying an open policy from two places:

- On the Governance Strategies page, select **Add Strategy**, then **Apply Policy**.

- On an API instance, select the **Apply Policy** action to open the Policy Library.

Each policy appears with its name, category, and a short description of what it enforces. You can
filter policies by category:

- **Access and Security**

- **Compliance and Observability**

- **Data Privacy and Integrity**

- **Performance and Cost**

Select **All Domains** to see every policy, or **Custom** to see policies that don’t fall into the
preceding categories. Each filter shows the number of policies it contains.

## Apply an Open Policy

The apply steps vary depending on where you start.

### From the Governance Strategies Page

1.  On the Governance Strategies page, select **Add Strategy**, then **Apply Policy**.

2.  On the **Select Policy** step, select the policy you want to apply.

3.  On the **Configure Policy** step, set the policy parameters. Required and optional fields vary
    by policy type.

4.  On the **Scope** step, choose whether to apply the policy globally or to specific API instances.

5.  On the **Name & Description** step, name the policy. This step appears only when you apply the
    policy globally.

6.  On the **Review** step, review the summary, then apply the policy.

### From an API Instance

1.  On the API instance, select the **Apply Policy** action to open the Policy Library.

2.  On the **Select Policy** step, select the policy you want to apply.

3.  On the **Configure Policy** step, set the policy parameters. Required and optional fields vary
    by policy type.

4.  On the **Select Instances** step, select the API instances where you want to apply the policy.

5.  On the **Review & Apply** step, review the summary, then apply the policy.

When you apply a policy, the platform validates it against your governance configuration and then
creates the corresponding native policy on each selected instance’s gateway.

Applying a policy is an asynchronous, tracked operation, not a fire-and-forget action. When you
apply a policy to more than one instance, each instance reports its own result, so you can see which
instances succeeded and which failed. To confirm the outcome on each target, review the **Activity
log** tab of the instance. See [Track Policy Operations in the Activity Log](https://docs.mulesoft.com/agent-fabric/policies-activity-log).

For how open policies map to each provider’s native policy, and which policies you can then edit,
enable, disable, or remove afterward, see [Open Policies](https://docs.mulesoft.com/agent-fabric/policies-open) and
[Apply and Manage Policies](https://docs.mulesoft.com/agent-fabric/policies-apply-manage).

## Apply Open Policies from an AI Tool

You can also apply open policies from an AI tool, such as your IDE’s AI assistant, by using the
MuleSoft MCP Platform Server.

1.  Find the policy to apply by calling
    [list\_universal\_policies](https://docs.mulesoft.com/mulesoft-mcp-server/reference-mcp-tools-platform#list-universal-policies).
    To narrow the results, pass part of the policy name or label in `policy_name_hint`. The response
    returns each policy’s canonical name and its configuration schema.

2.  Apply the policy by calling
    [apply\_universal\_policy](https://docs.mulesoft.com/mulesoft-mcp-server/reference-mcp-tools-platform#apply-universal-policy)
    with these parameters:

    - `policy_name`: The canonical name returned by `list_universal_policies`.

    - `instance_ids`: The IDs of the API instances to apply the policy to. Instances can be on
      different gateways.

    - `configuration`: Optional. Values that match the policy’s configuration schema.

As with the console, the request is accepted and runs asynchronously. To confirm the outcome on each
instance, review the instance’s **Activity log** tab. See
[Track Policy Operations in the Activity Log](https://docs.mulesoft.com/agent-fabric/policies-activity-log).

## See Also

- [Manage Policies on Gateway Providers](https://docs.mulesoft.com/agent-fabric/policies-overview)

- [Open Policies](https://docs.mulesoft.com/agent-fabric/policies-open)

- [Apply and Manage Policies](https://docs.mulesoft.com/agent-fabric/policies-apply-manage)

- [Track Policy Operations in the Activity Log](https://docs.mulesoft.com/agent-fabric/policies-activity-log)

- [Provider Support and Limitations for Policies](https://docs.mulesoft.com/agent-fabric/policies-provider-reference)

- [Create Governance Strategies](https://docs.mulesoft.com/agent-fabric/governance-create-strategy)

- [Work with Governance Strategies](https://docs.mulesoft.com/agent-fabric/governance-work-with-strategies)

- [View Service Details in the Portfolio](https://docs.mulesoft.com/agent-fabric/services-view-details)

- [MuleSoft Platform MCP Server Tool Reference](https://docs.mulesoft.com/mulesoft-mcp-server/reference-mcp-tools-platform)

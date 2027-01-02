---
product: Agent Fabric
keywords: apply policy, edit policy, remove policy, enable policy, disable policy, external gateways, api manager
---

# Apply and Manage Policies

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Apply, edit, enable, disable, and remove policies on an API instance from the **Policies** tab in
**Portfolio**. These actions work on Anypoint gateways (Omni and Mule), and on external providers
such as Google Apigee, Azure API Management, Kong Gateway, and Amazon API Gateway, subject to
per-provider support. See
[Provider Support and Limitations for Policies](policies-provider-reference).

> [!NOTE] Automate policy application and management using the MuleSoft MCP Platform Server. For
> details, see
> [apply\_policy\_to\_instance](../mulesoft-mcp-server/reference-mcp-tools-platform#apply-policy-to-instance)
> and related Policy Management tools in the MuleSoft MCP Platform Server Tool Reference.

## Before You Begin

Before getting started, make sure you have:

- An Anypoint Platform account.

- The API Manager: Manage Policies permission.

- The Organization Administrator role, required to load the open policy catalog, open a policy
  configuration form, and apply an open policy, or to apply, edit, enable, disable, or remove native
  policies on external gateways. Without this role, those actions fail or the catalog is empty.
  Listing native policy templates on an external gateway still uses the View Policies permission.
  Viewing policies already applied on Omni or Mule gateways still uses the View Policies or Manage
  Policies permission.

  For more information, see [Agent Fabric Permissions](get-started#permissions).

- For external providers, a connected scanner for that provider. Anypoint reuses the same connection
  and credentials you configured for scanning to authorize and perform policy changes. There’s no
  second set of provider credentials to configure. The per-provider setup you must do on your side
  (for example, Apigee roles and permissions) is described in
  [Provider Support and Limitations for Policies](policies-provider-reference).

> [!NOTE] Button state is a hint, not the final authorization. The **Policies** tab enables or
> disables actions based on what it believes you can do, but the real permission check happens when
> the background job talks to the provider. If you lack permission there, the operation fails and
> the failure appears in the **Activity log**. When Anypoint can’t reliably determine your
> permissions, it keeps the actions available rather than blocking them; if you aren’t authorized,
> the gateway rejects the request when the background job runs. For providers Anypoint can’t check
> at all, actions can appear disabled.

## Apply a Policy

1.  In **Portfolio**, open the API and select the instance.

2.  Open the **Policies** tab and select **Apply Policy**.

3.  Choose the policy and configure it.

4.  If the provider requires a policy name, enter one.

    Policy naming applies to Apigee only, where the name is the policy’s unique identity on the
    gateway, not just a label. Choose it deliberately: the name is required at creation and you
    can’t change it later. Other providers don’t use policy names. See
    [Policy Naming and Identity](#policy-naming-and-identity).

5.  Apply the policy. Anypoint accepts the request and performs it in the background. Confirm the
    outcome in the **Activity log** tab. See
    [Track Policy Operations in the Activity Log](policies-activity-log).

To apply an open policy across multiple providers at once, use the **Policy Library** instead. See
[Open Policies](policies-open).

## Policy Edit Restrictions

Having permissions is necessary but not sufficient to edit a policy. Anypoint supports editing the
curated set of policies that back the open use cases, plus several additional native Kong policies
(see [Open Policies](policies-open)); other recognized policies are view-only. Native policies
created from an open use case are editable like any other supported native policy. When **Edit
Configuration** is unavailable, the UI explains why. Common reasons include:

- Anypoint doesn’t recognize the policy’s template, or doesn’t yet support managing policies with
  its schema.

- The policy’s configuration doesn’t match its expected schema. To resolve this issue, open a
  support case.

- The policy is scoped above the instance rather than to it.

- The policy has conditional rules.

- The policy has no provider reference.

- The provider doesn’t support the action.

- Another operation is already in progress on the policy.

For Amazon API Gateway, also see
[Amazon API Gateway Specific Behavior](policies-provider-reference#aws-specific-behavior) for
policy-specific edit restrictions.

## Enable, Disable, and Remove

You can enable, disable, and remove policies more broadly than you can edit them, because these
actions don’t require a recognized configuration shape. It’s normal to see a policy where **Edit
Configuration** is unavailable while **Enable Policy**, **Disable Policy**, and **Remove Policy**
remain available, as long as the provider supports that action.

- **Enable Policy** / **Disable Policy** toggle a policy on or off. Apigee, Azure API Management,
  and Amazon API Gateway have no native enable/disable state, so these actions aren’t available
  there. See
  [Supported Actions by Provider](policies-provider-reference#supported-actions-by-provider).

- **Remove Policy** detaches the policy from the instance.

While an operation is in progress, the provider locks further changes until it finishes. The scope
of that lock differs by provider: Apigee, Azure API Management, and Amazon API Gateway lock the
entire instance, so no other policy operation on that instance can start until the current one
completes; Kong Gateway locks only the policy being changed, so you can work with other policies on
the same instance at the same time. You can track progress in the **Activity log**. See
[Instance Locking During Operations](policies-provider-reference#instance-locking-during-operations).

## Policy Naming and Identity

Policy naming applies to Apigee only. Other providers don’t require a user-supplied policy name, and
you aren’t required to enter one. On Apigee, the name is the policy’s unique identity on the
gateway, not just a label:

- The name is required at creation.

- The name can’t be changed afterward. On a later edit, the name field is fixed: editing changes the
  policy’s configuration, never its name.

- To change a name, remove the policy and create a new one.

An Apigee edit that tries to change the name is rejected, because the name is the on-gateway
identifier.

For Amazon API Gateway, the platform identifies IP filtering rules from the scanned configuration
instead of requiring a name. When you edit a rule, the platform keeps its existing name. To change a
policy target, remove the policy and apply it again.

## See Also

- [Manage Policies on Gateway Providers](policies-overview)

- [Open Policies](policies-open)

- [Track Policy Operations in the Activity Log](policies-activity-log)

- [Provider Support and Limitations for Policies](policies-provider-reference)

- [View Service Details in the Portfolio](services-view-details)

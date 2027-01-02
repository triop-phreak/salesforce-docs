---
product: Agent Fabric
keywords: policies, gateway policies, external gateways, apigee, azure api management, kong, api manager
---

# Manage Policies on Gateway Providers

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Manage policies not only on Omni and Mule gateways but on external gateway providers, such as Google
Apigee, Azure API Management, and Kong Gateway. You work with these policies entirely through the
enhanced MuleSoft experience, from the **Policies** tab of an API instance in **Portfolio**.

## Before You Begin

Before getting started, make sure you have:

- An Anypoint Platform account.

- The API Manager: Manage Policies permission to apply, edit, enable, disable, or remove policies.

- The Organization Administrator role to apply open policies, or to apply, edit, enable, disable, or
  remove native policies on external gateways. Without this role, you can’t load an open policy
  catalog, open a policy configuration form, apply an open policy, or apply, edit, enable, disable,
  or remove native policies on an external gateway. Listing native policy templates on an external
  gateway still uses the View Policies permission.

  For more information, see [Agent Fabric Permissions](get-started#permissions).

- A provider scanner already connected for each external provider whose policies you want to manage.
  Policy management reuses the same connection you set up for scanning. See
  [Enable Automated Service Discovery](scanners-add-from-providers).

## Reading Policies vs. Writing Policies

There are two distinct ways you interact with provider policies:

- Read (discover and display): Provider scanners import the full catalog of policies attached on the
  provider so you can see them on the **Policies** tab. This is view-only. See
  [View Read Policies Discovered by Scanners](services-view-details#view-read-policies-discovered-by-scanners).

- Write (create, edit, enable, disable, remove): From the same **Policies** tab, you can manage a
  curated subset of policies directly on the provider. This is the feature described in this
  section.

## The Editability Rule

Agent Fabric recognizes and displays every policy it discovers, but you can create and edit only a
curated set: the policies that back the open use cases, plus several additional native Kong
policies. See [Open Policies](policies-open). Other recognized policies are view-only.

You can remove, enable, and disable policies more broadly than you can edit them, so it’s normal to
see a policy where **Edit Configuration** is unavailable while **Remove Policy** and the enable and
disable actions remain available, as long as the provider supports that action. See
[Apply and Manage Policies](policies-apply-manage) and
[Provider Support and Limitations for Policies](policies-provider-reference).

## How Policy Operations Work

Every policy change on an external provider, such as apply, edit, enable, disable, or remove, runs
asynchronously: Agent Fabric accepts the request and performs the work on the provider in the
background. Because an accepted request isn’t the same as an applied policy, confirm the outcome in
the Activity log tab for the API instance. See
[Track Policy Operations in the Activity Log](policies-activity-log).

## See Also

- [Open Policies](policies-open)

- [Apply and Manage Policies](policies-apply-manage)

- [Track Policy Operations in the Activity Log](policies-activity-log)

- [Provider Support and Limitations for Policies](policies-provider-reference)

- [View Service Details in the Portfolio](services-view-details)

- [Enable Automated Service Discovery](scanners-add-from-providers)

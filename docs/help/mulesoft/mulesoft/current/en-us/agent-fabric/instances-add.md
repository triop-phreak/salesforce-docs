---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: d194a1c0653662edd90d57a3fb515c0060ce4180677e3c8e114e88763982091c
title: Create and Manage Instances of Services
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/agent-fabric/instances-add.md
canonical_url: https://docs.mulesoft.com/agent-fabric/instances-add
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 7f62293afd59f671878d4d455300276b85dbfca29a9f5478b709c1c7c03d7c09
description: MuleSoft Documentation Site
products:
  - Agent Fabric
latest: true
---
---
product: Agent Fabric
keywords: api instances, apis catalog, create instance, manage instances, api management, instance configuration
---

# Create and Manage Instances of Services

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Instances represent how a service runs in a specific environment, such as production or sandbox, and
how traffic reaches it through gateways or runtimes your organization manages.

Services such as APIs, agents, MCP servers can include instances. Manage instances from the service
detail page through the **Instances** tab.

Managed paths through Anypoint Omni Gateway can provide additional policy and monitoring
integrations if your organization supports them. Unmanaged or external paths remain available when
they align with your operating model.

Watch this video to see how to create and manage instances:

![](https://play.vidyard.com/yNgFyJtT4MV6fYSvwbaZQ2.jpg)

## Before You Begin

Before getting started, make sure you have:

- An Anypoint Platform account.

- These permissions:

  - API Manager: API Creator to create instances.

  - API Manager: View APIs Configuration to view instances.

  - API Manager: Manage APIs Configuration to edit instances.

  API Manager permissions apply to individual environments. Grant permissions in each environment
  where you need them.

  For more information, see [Agent Fabric Permissions](https://docs.mulesoft.com/agent-fabric/get-started#permissions).

## Open the Service Catalog

1.  In **Portfolio**, open the catalog for the service type, such as **APIs**, **Agents**, or **MCP
    Servers**.

2.  Select a service to open its detail page.

3.  Open the **Instances** tab.

Field names, required metadata, and available gateway or runtime options depend on the selected
service type and your organization’s configuration.

## Create an Instance

1.  In the **Instances** tab, click **Add Instance**.

2.  Select the instance type:

    - **Managed Instance** – Creates a new instance on an Omni Gateway with full support for
      authentication, monitoring, and policy enforcement.

    - **Unmanaged Target** – Creates a basic record of an API endpoint. You can add management for
      this endpoint later.

3.  Complete the **Instance** fields:

    - **Environment** – Select the environment where the instance runs, such as Sandbox or
      Production.

    - **Omni Gateway** – Select the gateway to route traffic through. Required for managed
      instances.

    - **Version** – Select the API version for this instance.

    - **Label** – Optional label to identify the instance.

4.  Under **Target**, enter the **Target URL** where the instance proxies requests.

5.  Click **Create Instance**.

## After Creating or Updating an Instance

After creating or updating an instance, you can continue managing the service through related areas
of the experience.

- Use the **Policies** tab to review or apply policies to the instance.

  For a managed instance on an Omni Gateway, policies are enforced through the Omni Gateway.

  For an instance discovered on a third-party API gateway (Azure API Management, Google Apigee, or
  Kong Gateway), the **Policies** tab applies policies directly to the provider through policy
  write, with no Omni Gateway in the request path. This requires a scanner connection whose
  credentials carry the provider’s write scope. If the connection has only read access to the
  provider, the instance appears as **Read-Only** and policy actions are unavailable. For write
  scopes and requirements, see
  [Policy Write Prerequisites](https://docs.mulesoft.com/agent-fabric/scanners-prerequisites-reference#_policy_write_prerequisites). For
  the apply and management workflow, see [Apply and Manage Policies](https://docs.mulesoft.com/agent-fabric/policies-apply-manage).

  If the instance uses a Kong gateway, applying a policy targets the gateway level and protects all
  services in that gateway.

- Use the **Monitoring** tab to review metrics and runtime performance when monitoring is available.

- Coordinate with platform owners if DNS, certificates, or upstream routing changes must happen
  outside the product.

## See Also

- [Add Services to Your Portfolio](https://docs.mulesoft.com/agent-fabric/services-add-to-portfolio)

- [Register Services Manually](https://docs.mulesoft.com/agent-fabric/services-register-manually)

- [Connect to Service Providers](https://docs.mulesoft.com/agent-fabric/services-connect-providers-to-add)

- [View Service Details in the Portfolio](https://docs.mulesoft.com/agent-fabric/services-view-details)

- [Monitor Services in Your Portfolio](https://docs.mulesoft.com/agent-fabric/services-monitor)

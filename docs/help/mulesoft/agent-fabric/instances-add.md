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

  For more information, see [Agent Fabric Permissions](get-started#permissions).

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

    - **Port** – For a managed instance on a Managed Omni Gateway, select the port the instance
      listens on. Select `8081` (ingress) to receive inbound traffic through the gateway’s public or
      internal endpoint. Select `8082` (egress) to receive traffic only through the cluster
      endpoint. The instance URL for an instance on `8082` is accessible only from inside the
      cluster, not from outside the private space. For more information, see
      [Managed Omni Gateway Endpoints](../gateway/latest/gateway-managed-set-up#managed-omni-gateway-endpoints).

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
  [Policy Write Prerequisites](scanners-prerequisites-reference#_policy_write_prerequisites). For
  the apply and management workflow, see [Apply and Manage Policies](policies-apply-manage).

  If the instance uses a Kong gateway, applying a policy targets the gateway level and protects all
  services in that gateway.

- Use the **Monitoring** tab to review metrics and runtime performance when monitoring is available.

- Coordinate with platform owners if DNS, certificates, or upstream routing changes must happen
  outside the product.

## See Also

- [Add Services to Your Portfolio](services-add-to-portfolio)

- [Register Services Manually](services-register-manually)

- [Connect to Service Providers](services-connect-providers-to-add)

- [View Service Details in the Portfolio](services-view-details)

- [Monitor Services in Your Portfolio](services-monitor)

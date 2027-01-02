---
product: Build Agent Networks
version: 2.0
is-latest-version: true
---

# Deploy Agent Network Instances

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Deploy your agent network instance to a CloudHub 2.0 shared space, a CloudHub 2.0 private space, or
to a Runtime Fabric target. For more information, see
[Control Plane Hosting Options](../../hosting-home/#control-plane-hosting-options).

Additionally, agent brokers follow the same monthly patching cadence as CloudHub 2.0. For the update
schedule, see
[MuleSoft Commercial Cloud Schedule](../../release-notes/cloudhub-2/cloudhub-2-runtimes-release-notes#mulesoft-commercial-cloud-schedule).

## Agent Network Deployments and Omni Gateway

When you deploy, Omni Gateway secures inbound traffic to your agent network and outbound traffic
from your brokers, agents, and MCP servers.

Omni Gateway applies these policies automatically at deployment.

<table><colgroup><col> <col></colgroup><thead><tr><th>Agent Type</th><th>Policy</th></tr></thead><tbody><tr><td><p>Broker</p></td><td><div><div><ul><li><p>A2A Agent Card policy</p></li><li><p>Tracing policy</p></li><li><p>Agent Connection Telemetry policy</p></li></ul></div></div></td></tr><tr><td><p>Agent</p><p>(ingress and egress)</p></td><td><div><div><ul><li><p>A2A Agent Card policy</p></li><li><p>Tracing policy</p></li><li><p>Agent Connection Telemetry policy</p></li></ul></div></div></td></tr><tr><td><p>MCP Server</p><p>(ingress and egress)</p></td><td><div><div><ul><li><p>MCP Support policy</p></li><li><p>Tracing policy</p></li><li><p>Agent Connection Telemetry policy</p></li></ul></div></div></td></tr></tbody></table>

### Last-Mile Security Considerations for Agent Networks

Agent networks in version 2.0 don’t support Last-Mile Security for outbound (egress) traffic on the
Omni Gateway. If you have enabled Last-Mile Security, the agent network deploys and the broker can
answer general questions, but it can’t route requests to downstream agents or MCP servers.

Agent networks route outbound traffic through the egress gateway (on port 8082, cluster endpoint).
Last-Mile Security enforces TLS on the ingress-gateway-to-pod hop. The outbound path bypasses this
hop, so the connections can’t be established.

If your deployment requires Last-Mile Security for other applications, deploy your agent network to
a separate egress gateway that has Last-Mile Security disabled.

The broker’s `egressgw.url` resolving to the cluster endpoint is expected behavior, regardless of
the Last-Mile Security setting.

## Before You Begin

Make sure you review the [prerequisites](agent-network-get-started#before-you-begin) for setting up
agent network gateways and deployment targets.

> [!IMPORTANT] Redeploying an agent network to a different target or gateway (for example, switching
> between a shared space and a private space, or changing to a different gateway) is not supported
> and fails with a Runtime Manager error. To deploy to a different target or gateway, first manually
> delete the existing Runtime Manager application, then redeploy.

When you deploy your agent network, the system deploys one instance for each connection defined in
your agent network. If your agent network contains brokers, the system deploys one instance per
broker. The system doesn’t deploy connections that your network references from another project. For
more information, see [Deploy a Network That Uses Shared Connections](#deploy-shared-connections).

## Deploy Your Network Using MuleSoft Vibes

Details

Use MuleSoft Vibes to deploy your agent network instances. For more information, see
[Creating API Specs with MuleSoft Vibes](../../anypoint-code-builder/vibes-api-ai-create-spec).

1.  In the Anypoint Code Builder activity bar, click the agent icon
    ![](_images/af-acb-dev-agent-icon.png).

2.  Tell the agent that you want to deploy your agent network. MuleSoft Vibes does the rest.

To get started, try one of these suggested messages.

- Deploy my agent network project to the production environment.

- Deploy the hello-world-network project to staging.

- Deploy agent network project at /path/to/project to dev environment with specific gateways.

- Deploy my agent network to CloudHub 2.0.

## Deploy Your Network Using Anypoint Code Builder

Details

Deploy your agent network instance to a CloudHub 2.0 space or Runtime Fabric target directly from
Anypoint Code Builder.

1.  If you’re not logged in already, log in to your Anypoint Platform account.

2.  In Anypoint Code Builder, choose one of the following:

3.  In Explorer, right-click a project file and select **Deploy Agent Network**.

4.  From the Command Palette, run this command: **MuleSoft: Deploy Agent Network**.

5.  In Deploy Agent Network, specify the environment, target space, gateways, and other deployment
    information. If you don’t see any deployment targets to select, then you need to set up your
    target deployment space and set up gateways. For instructions, see
    [Get Started with Agent Networks](agent-network-get-started).

6.  Select **Deploy**.

7.  Your instances are now deployed and ready to test. The system deploys one instance for each
    connection defined in your agent network. If your agent network contains brokers, the system
    deploys one instance per broker.

Next, discover your agent network assets in **Agents & Tools** in Exchange, view your agent network
in Agent Visualizer, apply a governance policy in API Manager, or monitor your agent network
activity in Anypoint Monitoring.

## Deploy a Network That Uses Shared Connections

If your agent network references connections that other agent network projects share, the system
doesn’t deploy those connections. Your network points to the connections that the producer projects
already deployed. Before you deploy your network, make sure that each producer project meets these
requirements:

- The producer project is deployed in the same environment.

- The deployed version of the producer project is the same version listed in the `dependencies` of
  your `exchange.json`. If the versions differ, update the dependency version and rebuild, or
  redeploy the producer project at the version that your network depends on.

- The producer project’s connection is deployed on the same egress gateway that you select for your
  network. If it’s deployed on a different gateway, redeploy the producer project on your network’s
  egress gateway, or deploy your network to the producer project’s deployment target.

When you undeploy your network, the system removes only the instances that your network deployed. It
doesn’t remove the shared connections that the producer projects deployed.

If a deployment fails, see
[Error: Shared Connection Not Deployed](agent-network-troubleshoot#shared-connection-not-deployed).
For more information about sharing connections, see
[Share Connections Across Agent Network Projects](agent-network-define-specification#share-connections).

## Undeploy Your Network Using MuleSoft Vibes

Use MuleSoft Vibes to undeploy your agent network instances. For more information, see
[Creating API Specs with MuleSoft Vibes](../../anypoint-code-builder/vibes-api-ai-create-spec).

1.  In the Anypoint Code Builder activity bar, click the agent icon
    ![](_images/af-acb-dev-agent-icon.png).

2.  Tell MuleSoft Vibes that you want to undeploy your agent network. MuleSoft Vibes does the rest.

To get started, try one of these suggested messages.

- Undeploy my agent network project from the production environment.

- Undeploy the \[project-name\] project from staging.

- Undeploy agent network project at /path/to/project from dev environment.

## Undeploy Your Network Using Anypoint Code Builder

Details

Undeploy your agent network instances directly from Anypoint Code Builder. When you undeploy, all
API instances and applications in the agent network are stopped and runtime resources are removed.

1.  If you’re not logged in already, log in to your Anypoint Platform account.

2.  In Anypoint Code Builder, choose one of the following:

3.  In the Explorer view, right-click a project file and select **Undeploy Agent Network**.

4.  From the Command Palette, run this command: **MuleSoft: Undeploy Agent Network**.

5.  In the confirmation dialog, select **Undeploy**.

6.  Anypoint Code Builder removes all deployed runtime resources. For details, check the Agent
    Fabric CLI output logs.

## Deploy or Undeploy a Network Using the Anypoint CLI

Details

If you run operations within a CI/CD environment, use Anypoint CLI plugin to set up, create, build,
publish, unpublish, deploy, and undeploy agent networks. For more information, see
[Build Agent Networks in a CI/CD Environment](agent-network-build-ci-cd-environment).

## Configure CPU and Memory Resources for an Agent Broker

To configure CPU and memory resources for brokers, deploy the agent network with the Anypoint CLI
Agent Fabric plugin. You can’t configure broker resources when you deploy from Anypoint Code
Builder.

By default, brokers reserve `20m` of CPU and `700Mi` of memory, with limits of `2000m` CPU and
`700Mi` memory.

Specify the resource settings in a deployment configuration file or directly in the deploy command.
Don’t use both methods in the same command.

To specify the settings in a deployment configuration file:

1.  Create a `deployment-config.yaml` file with the resource settings:

    ```yaml
    brokers:
      resources.cpu.reserved: 20m
      resources.cpu.limit: 2000m
      resources.memory.reserved: 700Mi
      resources.memory.limit: 700Mi
    ```

2.  Pass the file to the deploy command with `--deployment-properties-file`:

    \--deployment-properties-file=/path/to/deployment-config.yaml

To specify a resource setting directly in the deploy command, use `--deployment-property` with the
broker scope, resource property, and value. For example, to reserve `50m` of CPU:

\--deployment-property brokers:resources.cpu.reserved:50m

### Resource Requirements for Runtime Fabric Targets

Before you deploy an agent network to a Runtime Fabric target, set a resource quota on the namespace
that covers both of the following:

- The API Manager instances that run in the gateway: one for each broker’s ingress, and one for each
  agent, MCP server, and LLM in the network.

- The agent network application, which runs the engine for all brokers together. Use the CPU and
  memory that you configure for it. The resource settings apply to the whole application, not to
  individual brokers.

If the namespace quota is too low, Kubernetes can’t create the pods, and the deployment fails with
error `3018` (`commandTimeout`) instead of an insufficient-resources error.

To check the quota and confirm that the pods are running after you deploy, run:

- Kubernetes

- OpenShift

```ssh
kubectl describe resourcequota -n <namespace>
kubectl get pods -n <namespace>
```

```ssh
oc describe resourcequota -n <namespace>
oc get pods -n <namespace>
```

## Resolve Agent Network Deployment Errors in Anypoint Code Builder

If you try to deploy an agent network project and see errors related to CLI version, install the
latest Anypoint Code Builder version (1.24.1 or later) and then rebuild, republish, and deploy your
project.

If you try to deploy an agent network project and see errors related to invalid API metadata, use
API Manager to delete existing API instances that were created with previous a Anypoint Code Builder
version. Then rebuild, republish, and deploy your project.

## See Also

- [Agent Network 2.0 Project File Reference](agent-network-project-files)

- [Agent Fabric Overview](../../agent-fabric/)

- [Managed Omni Gateway in Shared Spaces with Unified Traffic Control](https://blogs.mulesoft.com/news/managed-omni-gateway-in-shared-spaces-with-unified-traffic-control/)

[Troubleshoot Agent Networks](agent-network-troubleshoot)

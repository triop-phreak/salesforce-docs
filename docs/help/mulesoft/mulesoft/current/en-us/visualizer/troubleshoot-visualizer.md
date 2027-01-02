---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 5c6a7d126490aa8bc9c276838a42571b7b2dfa4ae0edaf84036b5a1cc6b5bf5b
title: Troubleshooting API Visualizer
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/visualizer/troubleshoot-visualizer.md
canonical_url: https://docs.mulesoft.com/visualizer/troubleshoot-visualizer
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 61a16db8caa628999601f8d99838c4959316768f7b86d0ef31ff061beaee15bd
description: MuleSoft Documentation Site
products:
  - API Visualizer
latest: true
---
---
product: API Visualizer
---

# Troubleshooting API Visualizer

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

If you encounter an error or an issue while using API Visualizer, you can try these solutions.

## Why are no applications loading?

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Error Message</th><th>Cause</th><th>Solution</th></tr></thead><tbody><tr><td><div><div><p><code>You don’t have access to any ${environment_type} environments. You can request access from your org admin.</code></p></div></div></td><td><div><div><p>Either the organization or business group does not have the specified environment configured, or you do not have the necessary permissions.</p></div></div></td><td><div><div><p>Learn more about <a href="https://docs.mulesoft.com/access-management/roles">role permissions</a> or request the CloudHub Network Viewer permission in Anypoint Runtime Manager from your org administrator.</p></div></div></td></tr><tr><td><div><div><p><code>There are no services to show in the selected environments. Update the applications' runtime versions so they can appear in API Visualizer.</code></p></div></div></td><td><div><div><p>API Visualizer currently supports only applications deployed to CloudHub and standalone Mule runtime engines (Mule) with specific runtimes.</p></div></div></td><td><div><div><p>If you know that you have applications deployed in a supported environment, but are not seeing them in the API Visualizer canvas, update your applications to use the supported Mule version. View a list of <a href="https://docs.mulesoft.com/visualizer/setup">supported Mule runtime engines</a>.</p></div></div></td></tr><tr><td><div><div><p>Apps aren’t appearing (and you aren’t getting a specific error message).</p></div></div></td><td><div><div><p>API Visualizer only supports specific Mule versions (runtimes).</p></div></div></td><td><div><div><p>If you are not seeing some of your applications in the API Visualizer canvas or in the services list, check your filters. If the filters are not the issue, update your applications to use a different <a href="https://docs.mulesoft.com/visualizer/setup">supported Mule version</a> for the applications to appear on the canvas. If you have upgraded to a version of Mule 4 that was released after March 22, 2019, <a href="https://docs.mulesoft.com/monitoring/configure-monitoring-cloudhub">enable monitoring</a> before the applications and metrics can appear.</p></div></div></td></tr></tbody></table>

## Why can’t I see metrics for my applications?

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Error Message</th><th>Cause</th><th>Solution</th></tr></thead><tbody><tr><td><div><div><p><code>You cannot view metrics because you do not have Anypoint Monitoring for this account. Learn more</code></p></div></div></td><td><div><div><p>While all users have access at no additional cost to API Visualizer and Anypoint Monitoring, your account is first enabled.</p></div></div></td><td><div><div><p>File a support ticket or contact your Customer Success representative and ask for your account to be enabled.</p></div></div></td></tr><tr><td><div><div><p><code>Metrics aren’t available for this app. Update the runtime version.</code></p></div></div></td><td><div><div><p>The application is not using a Mule version that supports Anypoint Monitoring metrics.</p></div></div></td><td><div><div><p>For CloudHub applications, use an <code>-AM</code> Mule to support Anypoint Monitoring, or upgrade to a Mule 4 version available after March 22, 2019, and then enable the Monitoring agent. View a list of <a href="https://docs.mulesoft.com/visualizer/setup">supported Mule versions</a>.</p></div></div></td></tr></tbody></table>

## Why can’t I see metrics for my connections?

Metrics at the connection level are only available for certain types of connections. For more
information on edge metrics compatibility, see
[Supported Connection-Level Metrics](https://docs.mulesoft.com/visualizer/connection-metrics-compatibility).

## I seem to have permissions issues

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Error Message</th><th>Cause</th><th>Solution</th></tr></thead><tbody><tr><td><div><div><p><code>You don’t have permissions to edit this node. Learn more.</code></p></div></div></td><td><div><div><p>You need the Visualizer Editor permission to edit in API Visualizer.</p></div></div></td><td><div><div><p>Learn more about the different permissions in API Visualizer and how to configure <a href="https://docs.mulesoft.com/access-management/roles#custom-roles">custom roles</a>.</p></div></div></td></tr><tr><td><div><div><p><code>Metrics are hidden for this app because you don’t have the <strong>Runtime Manager "Read Application"</strong> permission for its environment. Learn more.</code></p></div></div></td><td><div><div><p>You have selected an application that belongs to an environment for which you do not have the Read Application permission. The node is showing only because it is a dependency of another node.</p></div></div></td><td><div><div><p>Learn more about <a href="https://docs.mulesoft.com/access-management/roles">configuring permissions</a>.</p></div></div></td></tr><tr><td><div><div><p><code>You cannot customize this service because you don’t have the <strong>Runtime Manager "Read Application"</strong> permission for its environment.</code></p></div></div></td><td><div><div><p>The node you selected belongs to an environment for which you do not have the Read Application permission. This node is displayed only because it is a dependency of another node.</p></div></div></td><td><div><div><p>Learn more about <a href="https://docs.mulesoft.com/access-management/roles">configuring permissions</a>.</p></div></div></td></tr></tbody></table>

## Limitations

### Why can’t I see the source of traffic from Anypoint Connector for Database (Database Connector)?

When you use Database Connector, API Visualizer does not indicate the type of database, such as
Postgres or Oracle, from which the traffic originates. Additionally, API Visualizer cannot
differentiate between instances of a database.

### Why do some Mule apps and APIs deployed on premises show incorrect or incomplete metrics and connection information?

Apps and APIs that are associated with a Mule domain appear in the API Visualizer application
network, but metrics and connection information related to these apps and APIs might be inaccurate.

### Why don’t I see metadata from an HTTP requester?

To avoid high graph cardinality, API Visualizer does not show outbound traffic to IP addresses or
localhost.

### Why don’t I see edges on the canvas for my hybrid apps?

Visualizer uses the host header and port number to identify a Mule app when generating edges.

In a hybrid deployment, if multiple Mule apps have the same host header and port number, Visualizer
can’t identify which Mule app is the caller and can’t draw the edge.

## See Also

- [Known Issues](https://help.salesforce.com/s/issues)

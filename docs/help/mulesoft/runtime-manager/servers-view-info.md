---
product: Runtime Manager
---

# View Server Information (Hybrid)

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

[![logo hybrid active](../_/img/icons/hybrid-cloud.svg "Hybrid")Hybrid](deployment-strategies#hybrid-deployments)[ ![logo server active](../_/img/icons/server-cloud.svg "Anypoint Platform PCE")Private Cloud Edition](deployment-strategies#anypoint-platform-private-cloud-edition)

The **Servers** tab in Runtime Manager enables you to view a list of the servers, server groups,
clusters, and API gateways in an environment. From this tab, you can also perform actions on these
components.

1.  From Anypoint Platform, select **Runtime Manager**.

2.  Click the **Servers** tab.

    Runtime Manager displays a list of servers, which includes the following information:

    **Name**

    Displays the name of the server, API gateway, server group, or cluster.

    **Status**

    Displays the current status.

    **Type**

    Indicates whether the component is a Mule server, API gateway, server group, or cluster.

    **Version**

    Displays the version of API gateway or Mule.

3.  Click the **Type** column to view additional properties and actions in the details pane.

4.  Click the name of the component to view its dashboard.

## Details Pane

The details pane includes:

- Status of the component

- Mule or API gateway version

- Runtime Manager agent version

- **Manage Server**, **Manage Group**, or **Manage Cluster** button, which takes you to the
  **Settings** page

- **View Dashboard** button, which takes you to the server’s dashboard page

  To view the dashboard for a server in a server group or cluster, click the server name in the
  details pane.

- For clusters, the type (unicast or multicast)

The tabs in the bottom provide more detail:

- Server groups and clusters display the list of servers and their statuses

- The applications running and the status of each

- Any plugins, such as Splunk and ELK

![\*Applications\* tab](_images/rtm-cluster-details-pane.png)

Figure 1. The screen shows the **Applications** tab, servers list, and **Plugins** tab.

## Server Dashboard

[![logo hybrid active](_images/logo-hybrid-active.png "Hybrid")](deployment-strategies#hybrid-deployments)

The server dashboard provides detailed performance metrics, including heap memory and CPU
performance:

![\*Heap Memory\* graph](_images/rtm-server-dashboards-page.png)

Figure 2. The screen shows the **Heap Memory** graph, applications list, and **CPU** graph.

This dashboard also provides the following information:

- A list of applications deployed to the server

- The status of each application

- Mule messages for each application

- Error messages for each application

## See Also

- [Server Status States](managing-deployed-applications#server_status_states)

- [Server Groups Status States](managing-deployed-applications#server_groups_status_states)

- [Cluster Status States](managing-deployed-applications#cluster_status_states)

- [Export Data to External Analytics Tools](sending-data-from-arm-to-external-analytics-software)

- [Monitoring Dashboards on Runtime Manager](monitoring-dashboards)

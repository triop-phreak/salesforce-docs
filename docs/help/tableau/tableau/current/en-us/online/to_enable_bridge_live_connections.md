---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7a35a9ba3ada01a06156ce75e168f35c62248ed8247089fdce5af5667a4aa2a5
title: Configure Pools
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/online/to_enable_bridge_live_connections.md
canonical_url: https://help.tableau.com/current/online/en-us/to_enable_bridge_live_connections.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 42d2bda6d85186ef297db04f2674d7e04a8846245dfc5cf59b26a229832ee6d2
description: Configure pools for load balancing Tableau Bridge clients.
products:
  - Tableau Cloud
---
[Skip to main content](#main-content)

# Configure Pools

This topic describes how site admins can configure and manage pooling for Bridge clients. Pooling allows clients across the site to load balance data freshness tasks for data sources or virtual connections that connect to private network data.

The purpose of a pool is to distribute (or load balance) data freshness tasks among the available clients in a pool whose access is scoped to a domain within your private network. Pools map to domains, giving you the ability to dedicate pools to keeping specific data fresh and maintaining security by restricting access to protected domains in your private network. Pools map to domains via Routing Rules, giving you the ability to dedicate pools to keeping specific data fresh and maintaining security by restricting access to protected domains in your private network.

Tableau Cloud distributes tasks across available clients in a pool at random. If a client's connection drops mid-operation, in-progress tasks fail. However, live queries retry immediately on another client in the pool without requiring manual intervention.

Although the client in the pool that performs the data freshness task is chosen at random, if for whatever reason a client can no longer perform the task, the task is automatically rerouted to another available client in the pool to handle the task. There is no additional intervention required from you or your users to support or manage the pool of clients.

Pooling is optimized for keeping data sources or virtual connections that connect to data on one or more private networks fresh. Pooling support does not extend to data sources that use Bridge (legacy) schedules.

In general, pooling is optimized for the following situations:

- **Bridge is used as a critical service.** If your organization requires that live query and scheduled refresh support must be available even if a client becomes unavailable.
- **Client is at capacity.** If your existing site traffic exceeds the current capacity of the client.
- **Tableau Cloud-managed schedules for file-based data sources.** Beginning with Bridge client version 2021.4.3, Bridge pools enable Bridge refresh schedules for file-based data sources.
- **Keeping data fresh on multiple private networks.**
- **Virtual connections.** (Requires Data Management) Bridge is required to refresh data in virtual connections that connect to private network data. For more information about virtual connections, see [About Virtual Connections and Data Policies](https://help.tableau.com/current/online/en-us/dm_vconn_overview.htm).

### Before configuring the pool

Before you can configure a client pool for your site, review the following:

- Clients must be installed and running. For more information about software and hardware, see [Plan Your Bridge Deployment](https://help.tableau.com/current/online/en-us/to_bridge_scale.htm#system).
- Clients are configured to run as a service. For more information, see [Application versus Service mode](https://help.tableau.com/current/online/en-us/to_bridge_client.htm#mode).
- The user authenticated into a client is a Tableau Cloud site admin. For more information about deploying Bridge, see [Plan Your Bridge Deployment](https://help.tableau.com/current/online/en-us/to_bridge_scale.htm).
- To keep virtual connections fresh, ensure all clients in the pool are running Bridge 2021.4 (or later).
- To load balance file-based data sources, ensure the following:
    - All clients in the pool are running Bridge 2021.4.3 (or later).
    - References to file data must use the full UNC path that includes the server name or hostname. For more information, see [About the Bridge Client](https://help.tableau.com/current/online/en-us/to_bridge_client.htm).
    - File-based data sources are extract only.

#### Note about user roles

Only site admins, or users with either the Site Administrator or Site Administrator Creator role, can configure and maintain pooled clients. Regardless of the type of user authenticated into the client, only site admins can add new pools, add clients to a pool, remove clients from a pool, and monitor clients in a pool.

#### Note about refresh jobs

The Jobs page can show you the completed, in progress, pending, canceled, and suspended all Bridge refresh jobs that use Bridge refresh schedules. This includes refreshes for file-based and non-file based data sources. For more information, see [About Bridge Refresh jobs](https://help.tableau.com/current/online/en-us/server_backgrounder_job_management.htm#bridge). For more information about various ways you can monitor Bridge activity, see [Monitor data freshness tasks](https://help.tableau.com/current/online/en-us/to_bridge_manage.htm#monitor).

### Step 1: Ensure clients can connect to the site

In order for Bridge to work with your site, you must allow clients to authenticate to the site.

1. Sign in to Tableau Cloud using your site admin credentials and go to the Settings page.
2. Click the **Authentication** tab and validate that the **Let clients automatically connect to this Tableau Cloud site** check box under the Connected Clients heading is selected. For more information about this check box, see [Access Sites from Connected Clients](https://help.tableau.com/current/online/en-us/to_connected_clients.htm).
    
    **Note:** If enabled, the connected clients option must be enabled to support multi-factor authentication with Tableau authentication. If connected clients are disabled for your site, Bridge can only support Tableau username and password authentication.

### Step 2: Configure a pool

Pools, which require Bridge 2021.4 (or later) clients, help route live query and extract refresh jobs to the appropriate private network. Use pools to access data distributed across multiple private networks, enable extract refreshes for file-based data sources, and to support data freshness tasks for virtual connections.

1. On the Bridge tab, under Pooling, click the Add New Pool button.
2. In the dialog box, enter a new pool name in the Pool text box and click Save.

After you have at least one pool configured, as part of the publishing process, Tableau Cloud associates certain data sources or virtual connections with Bridge and client pools automatically.

### Step 3: Configure Routing Rules for your pools

Routing rules tell Tableau Cloud which pool should serve live queries and extract refreshes for a private network domain (or IP address) and, optionally, one or more projects. Manage these rules on Tableau Cloud in site **Settings > Routing Rules**. For detailed configuration steps, see [Manage Routing Rules](https://help.tableau.com/current/online/en-us/routing_rules.htm).

The total number of combined pools and routing rules in your organization may not exceed 100.

#### Routing basis

Routing decisions are made strictly on the basis of hostname or IP address and, when using Routing Rules, the project containing the data source or virtual connection. Connection strings and individual connection parameters are not evaluated or used for routing.

#### Rule types

- **Allow**: Maps matching private network traffic to a designated named pool.
- **Block**: Blocks Bridge connectivity to the specified domain across the entire site. Block rules take no pool assignment and apply site-wide (you cannot block a domain for only specific projects).

#### Shared domains across pools

Without project scoping, a domain maps to only one pool. With Routing Rules, multiple pools can share the same domain as long as each rule pairs the domain with a unique set of projects.

Example: Route the same domain to different pools

When multiple projects need to access the same underlying host using dedicated client resources:

- Rule 1: Host `database.myco.lan` + Project A → routes to Pool A
- Rule 2: Host `database.myco.lan` + Project B → routes to Pool B

Each rule pairs the host domain with a distinct project. Therefore, both pools can share the domain without conflicting.

#### Managing domain and IP specifications

When configuring routing rules, specify the server names or IP addresses used in the data source connection or virtual connection:

- **Exact domain name**: Can be an FQDN or PQDN (e.g., mssql.myco.lan, fitness-challenge). Port numbers are not allowed.
- **Wildcards**: Use a leading wildcard followed directly by a period to cover subdomains (e.g., \*.myco.lan).
- **Exact IPv4 address**: Literal IPv4 addresses (e.g., 192.168.0.50). IPv6 addresses are not supported.
- **Subnet ranges**: Use CIDR notation to define IP ranges (e.g., 10.0.0.0/16).

Note: Do not use `*.tableau.com` in routing rules. The domain `*.online.tableau.com` is used for proxy filtering for outbound connections.

#### Routing rules syntax and guidelines

Use the following rules when specifying the domains and projects to route or restrict Bridge traffic:

- The total combined count of pools and routing rules may not exceed 100.
- Every domain and project combination must be unique; duplicate combinations cannot be saved.
- The specified domain or IP must be accessible by all Bridge clients within the assigned pool.
- Project-based routing evaluates the project containing the published data source or virtual connection, not the workbook or flow using it. Web-authored content is matched by domain only.
- Ensure at least one named pool exists before creating an Allow rule. The Default Pool remains available for backward compatibility, but named pools are recommended.
- An optional leading wildcard (\*) includes all subdomains and must be followed directly by a period (`*.myco.com`).
- Do not include port numbers. Exact domain names can be an FQDN or PQDN.
- Domain entries support alphanumeric characters (`A–Z, a–z, 0–9`) and common symbols (`- . * / @ # % & ( ) + = [ ] { } ; : " , < > ? | \`).

**Note:** Do not use `*.tableau.com` in routing rules. The domain `*.online.tableau.com` is used for proxy filtering for outbound connections.

<table style="width: 90%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0">
                    <colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 143px;">
                    <col class="TableStyle-Basic-Border-Column-Column1" style="width: 338px;">
                    <col class="TableStyle-Basic-Border-Column-Column1">
                    </colgroup><tbody>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Scenario</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Description</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">Example</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Exact domain name</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Can either be an FQDN or PQDN. Port numbers are not allowed.</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <p><code>myco.com</code>
</p>
                                <p><code>

marketing.myco.com</code>
</p>
                                <p>

<code>oracle.myco.com</code></p>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Range of domain names</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Use an optional leading wildcard (*) to include all subdomains. The * must be followed directly by a period.</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: normal;"><code>*.myco.com</code>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Exact IPv4 address</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Use an IPv4 literal (abbreviations are not allowed). IPv6 addresses are not allowed.</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: normal;">
                                <p><code>255.255.0.1</code>
                                </p>
                                <p><code>


192.168.0.0</code>
                                </p>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Range of IPv4 addresses</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Use CIDR subnet mask notation to include a range of IPv4 addresses.</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: normal;"><code>255.255.0.1/16</code>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Block rule</td>
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Site-wide deny. Blocks Bridge connectivity to matching hosts across the entire site regardless of pool. Does not take a pool assignment.</td>
                            <td class="TableStyle-Basic-Border-BodyA-Column1-Body1" style="font-weight: normal;"><code>oracle.myco.com</code> (Blocked)</td>
                        </tr>
                    </tbody>
                </table>

#### Routing rules examples

**Example 1: Database data**

Suppose you want Bridge to:

- Perform data freshness tasks for data located in `data.lan` and `sqlserver.myco.lan.`
- Prevent data freshness tasks for data located in `oracle.myco.lan`.

To enable Bridge to support this scenario, set up the following rules in site **Settings > Routing Rules**:

<table style="width: 90%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 143px;"> <col class="TableStyle-Basic-Border-Column-Column1"> <col class="TableStyle-Basic-Border-Column-Column1"> <col class="TableStyle-Basic-Border-Column-Column1"> <col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Domain</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Rule Type</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Pool</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Project</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">Result</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>*.lan</code></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Allow</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Pool A</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">All</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Refreshes data in <code>data.lan</code>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>sqlserver.myco.lan</code></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Allow</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: normal;">Pool B</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">All</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Refreshes data in<code> sqlserver.myco.lan</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><code>*.myco.lan</code></td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Block</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">(None - Site-wide)</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">All</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Blocks data freshness tasks site-wide for <code>*.myco.lan</code> (including<code> oracle.myco.lan</code>), while <code>sqlserver.myco.lan</code> remains unblocked via its explicit Allow rule.</td></tr></tbody></table>

**Example 2: File data**

Suppose you have file data (`\\fileserv.myco.lan\Shared\employees.csv`). To enable Bridge access to this file share, create an Allow rule assigned to your target pool using one of the following domain patterns:

- Option 1: `*.lan`
- Option 2: `*.myco.lan`
- Option 3: `fileserv.myco.lan`

Note: The host machine must permit network access to the shared folder, references must use the full UNC path, and file-based data sources support extract refreshes only.

### Step 4: Add clients to a pool

Follow the procedure below to assign clients not already assigned to a pool.

**Note:** To support data freshness tasks for all data, ensure clients in the pool are running Bridge 2021.4 (or later).

1. On the Bridge tab in the **Unassigned Clients** table, navigate to the client you want to assign to a pool and click Assign.
2. In the Pool drop-down menu, select the pool you want to associate with the client.
3. Repeat step 2 for each unassigned client you want to assign to a pool.

## Troubleshoot pooling

**Bridge Refresh jobs fail with one of the errors listed below.**

The following errors can be seen on the Jobs page and the Background Tasks for Non Extracts admin view.

- "errorID=NO\_POOLED\_AGENTS\_ASSIGNED"
    
    This issue is specific to default pools and can occur for one of two reasons: 
    
    - When the server address or IP address of a data source does not match an active Routing Rule. This causes refresh jobs to route to the Default Pool where there may be no assigned clients. Ensure an Allow routing rule exists for the data source's domain and project, and that the rule points to an active pool.
    - When there are no clients in the default pool. To resolve this issue, add at least one Bridge 2020.2 (or later) client to the default pool. For more information, see [Step 4: Add clients to a pool](#step4).
- "errorID=NO\_POOLED\_AGENTS\_ASSIGNED\_NAMED\_POOL"
    
    This issue can occur when there are no clients in the named pool. To resolve this issue, add at least one Bridge 2021.4 (or later) client to the named pool. For more information, see [Step 4: Add clients to a pool](#step4).
- "errorID=NO\_AGENT\_IN\_POOL\_SUPPORTS\_REMOTE\_EXTRACT\_REFRESH"
    
    This issue can occur when a refresh job tries to run without at least one Bridge 2020.2 (or later) client in the pool. To resolve this issue, add at least one Bridge 2020.2 (or later) client to the pool. For more information, see [Step 3: Configure Routing Rules for your pools](#step3).
- "errorID=NO\_POOLED\_AGENTS\_CONNECTED"
    
    This issue can occur when none of the clients in the pool are available to run data freshness tasks. For more information, see the [Configure Pools](#status) section above.
- "errorID=REMOTE\_EXTRACT\_REFRESH\_ALL\_AGENTS\_BUSY" or "errorMessage: Maximum concurrency reached" in the client
    
    These issues can occur if the number of refresh jobs running at a given time exceeds the capacity of your client pool. To help resolve this issue, you can do the following: 
    
    - Add additional clients to the pool. For more information, see [Step 4: Add clients to a pool](#step4).
    - Increase the size of the **connectionPool** setting on each client. For more information, see [Change the Bridge Client Settings](https://help.tableau.com/current/online/en-us/to_sync_change_computer_site.htm#poolcapacity).
- **"errorID= AGENTS\_IN\_POOL\_REQUIRE\_UPGRADE"**
    
    Beginning with Tableau 2021.4, this issue can occur when the clients in the pool need to be upgraded to Bridge 2021.4 (or later) in order to run data freshness tasks. For more information about upgrading clients, see [Install Bridge](https://help.tableau.com/current/online/en-us/to_bridge_install.htm#upgrade-bridge).
- **Duplicate routing rules or unmatched project errors**
    
    If queries fail to route or error out:
    
    - **Duplicate rules**: Verify that duplicate rules combining the exact same domain and project do not exist.
    - **Project match**: Verify the data source or virtual connection resides in the project specified by the rule. If content is moved to another project, update the rule accordingly.
    
    For more troubleshooting guidance, see [Manage Routing Rules](https://help.tableau.com/current/online/en-us/routing_rules.htm)

**Bridge clients are being signed out**

This issue can happen if you deploy a large number of clients under the same Windows services account. When there are more than 10 clients running under one Windows services account, account security measures can cause clients to be logged out. For more information, see [Windows services account](https://help.tableau.com/current/online/en-us/to_bridge_scale.htm#windows).

**Other potential pooling issues**

When trying to diagnose issues related to pooling, consider reviewing the following log files for a client on the Bridge client machine: _tabbridgeclijob\_<process\_id>_, _jprotocolserver\_<process\_id_\>, _stdout\_jprotocolserver\_<process\_id>_. For more information, see [Change the Bridge Client Settings](https://help.tableau.com/current/online/en-us/to_sync_change_computer_site.htm#log-config).

**Adding a new pool results in error, An internal system error occurred**

Occurs if the total combined count of pools and routing rules exceeds the limit of 100.
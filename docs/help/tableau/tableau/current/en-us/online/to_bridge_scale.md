---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 67e0d6e62e2f485ae6cef3575405952d144ca030547f0510ce8d9e9fddc3bf11
title: Plan Your Bridge Deployment
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/online/to_bridge_scale.md
canonical_url: https://help.tableau.com/current/online/en-us/to_bridge_scale.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fea8879cb1b9f5a7ef400ed198ad20ec64b19159d6731f20fda1a9f5f94d7f33
description: Plan and optimize your Tableau Bridge deployment.
products:
  - Tableau Cloud
---
[Skip to main content](#main-content)

# Plan Your Bridge Deployment

As a site admin, if you're setting up Tableau Bridge for the first time or upgrading, there are a set of recommendations, best practices, and planning tasks to follow to optimize Bridge for your organization.

For a general overview of Bridge, see [Use Bridge to Keep Data Fresh](https://help.tableau.com/current/online/en-us/qs_refresh_local_data.htm).

Before you deploy Bridge, review the following information to help you, as the site admin, understand the different components of Bridge, how these components work together, and how they impact your Bridge deployment.

### Bridge software

Bridge is stand-alone software, provided at no additional cost, to use in conjunction with Tableau Cloud. Bridge is a thin client that you install behind a firewall to enable connectivity between private network data and Tableau Cloud.

To take advantage of the latest security and feature updates, always install the latest version of the Bridge client from the [Downloads](https://www.tableau.com/support/releases/bridge) page. For more information, see the [Install Bridge](https://help.tableau.com/current/online/en-us/to_bridge_install.htm) topic.

In most cases, you will own the set up and management of several clients, or pools of clients, in your organization.

- Clients can only be registered to one site at a time.
- There is no limit on how many clients that can be registered to a site.

### Database drivers

To facilitate connectivity between private network data and Tableau Cloud, Bridge requires drivers to communicate with some databases. Some driver software is installed with the client. Other driver software must be downloaded and installed separately. For more information, see the [Install Bridge](https://help.tableau.com/current/online/en-us/to_bridge_install.htm#database-drivers) section in the Install Bridge topic.

### Pooling capacity

By default, data freshness tasks, live queries, and data sources or virtual connections that use extract connections refreshed with Bridge refresh schedules, are distributed and load balanced across available clients in a pool. Tableau Cloud sends each job to one of the connected clients in the pool. You can't choose which client runs a job. Clients shown as **Disconnected** don't receive jobs.

  
| Data Freshness Task | Pooling Support | Concurrency Capacity |
| --- | --- | --- |
| Live query | Yes | 16 live queries per client |
| Extract connection - Bridge refresh schedule (Published data sources) | Yes | 10 refreshes per client ([can be configured](https://help.tableau.com/current/online/en-us/to_sync_change_computer_site.htm#poolcapacity)) |
| Extract connection - Bridge legacy schedule | No |  1 refresh per client |

Note on Live Query Concurrency:

- The capacity of 16 live queries per client is a default setting, not a configurable customer setting.
- When a client reaches this limit, any additional incoming requests wait in a queue on that specific client; they are not rejected and are not reassigned or moved to another client.
- Tableau Cloud selects among connected clients in the pool without regard to current client load.
- A separate per-site limit also applies concurrently to your deployment.

Bridge is designed to scale up and scale out. When configuring your Bridge deployment, consider the following:

- For a smaller pool of clients running on higher specification machines, each client can be scaled up to run more scheduled refresh jobs in parallel.
- For a larger pool of clients running on lower specification machines, though each client can run fewer refresh jobs in parallel, each client still provides high throughput and capacity for the pool as a whole.

For information about Tableau site capacity, see [Concurrent jobs capacity](https://help.tableau.com/current/online/en-us/to_site_capacity.htm#concurrent-jobs-capacity).

### Data access and authentication

The underlying data that a data source or virtual connection connects to often requires authentication. If authentication is required, the publisher or owner can configure how the database credentials are obtained.

For data sources

The authentication configuration options for data sources are: Prompt user or Embedded password.

If the data source is set to prompt users, database credentials are not stored with the connection. This means, a user who opens the data source (or workbook that uses the data source) must enter his or her own database credentials to access the data. If a data source is set up with the password embedded, database credentials are saved with the connection and used by anyone who accesses the data source (or workbook that uses the data source). For more information, see [Set Credentials for Accessing Your Published Data](https://help.tableau.com/current/pro/desktop/en-us/publishing_sharing_authentication.htm).

**For virtual connections**

Database credentials are stored with a virtual connection's connection and used by anyone who accesses the virtual connection.

### Content management

In most cases, the site admin owns and manages the Bridge clients. Content owners manage the data sources or virtual connections themselves for tasks that range from publishing to updating database credentials and refresh schedules.

### Timeout limits

Tableau Cloud (not Bridge) enforces a 15-minute timeout limit. This limit applies per request to live queries and Embedded Data Source (EDS) extract refreshes, and it includes any time spent waiting in the Bridge client's queue. A user session can run longer overall because a session can contain several individual requests. This 15-minute limit does not apply to Published Data Source (PDS) extract refreshes, which adhere to a default timeout of 24 hours (configurable by the client).

When the 15-minute limit is reached:

- You will receive a timeout error in the interface.
- Tableau Cloud stops waiting for the response. However, it does nothing to cancel or stop the running query on the underlying database.
- The query continues to execute on the database, consuming Bridge client capacity until it completes.
- When the query finally returns, the late result is discarded.

For more information, see [Change the Bridge Client Settings](https://help.tableau.com/current/online/en-us/to_sync_change_computer_site.htm#timeout).

### Hardware recommendations

The following table shows hardware guidelines for virtual environments running Bridge. These guidelines are based on the number of concurrent refreshes you need each client to be able to run in parallel.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0">
                    <colgroup><col class="TableStyle-Basic-Border-Column-Column1">
                    <col class="TableStyle-Basic-Border-Column-Column1">
                    <col class="TableStyle-Basic-Border-Column-Column1">
                    </colgroup><thead>
                        <tr class="TableStyle-Basic-Border-Head-Header1">
                            <th class="TableStyle-Basic-Border-HeadE-Column1-Header1" rowspan="2">&nbsp;</th>
                            <th class="TableStyle-Basic-Border-HeadD-Column1-Header1" colspan="2" style="text-align: center;">Refreshes running in parallel per client</th>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Head-Header1">
                            <th class="TableStyle-Basic-Border-HeadE-Column1-Header1" style="text-align: left;">&lt;=5</th>
                            <th class="TableStyle-Basic-Border-HeadD-Column1-Header1">&lt;=10</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">vCPU</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">4</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">8</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">RAM</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">16 GB</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">32 GB</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">NVMe SSD</td>
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">150 GB</td>
                            <td class="TableStyle-Basic-Border-BodyA-Column1-Body1">300 GB</td>
                        </tr>
                    </tbody>
                </table>

**Disk space considerations**

The required free space is determined by the combined size of the data extracts (the .hyper files) that are created in parallel on the Bridge Client. This process is similar to creating an extract in Tableau Desktop, where the extract file needs to be saved to disk temporarily.

To plan for disk space, calculate the maximum size of the data sources you expect to refresh concurrently. Ensure that the system drive has at least that amount of free space, plus a buffer, to accommodate the temporary files.

For Tableau Bridge on Windows, temporary disk usage is important to consider in your planning. See the section below, [Disk space planning for Windows](#disk-windows).

**Virtual environments**

All of Tableau’s products operate in virtualized environments when they are configured with the proper underlying Windows operating system and minimum hardware requirements.

- Amazon EC2
- Citrix environments (non-streaming)
- Google Cloud Platform
- Microsoft Azure
- Microsoft Hyper-V
- Parallels
- VMware

## Linux deployment

To use Bridge on Linux you must create a customized Docker image, install the RPM package, and then run Bridge from inside the container image. The Bridge on Linux project is supported on Red Hat and Amazon Linux. For more information, see [Install Bridge for Linux for Containers](https://help.tableau.com/current/online/en-us/to_bridge_linux_install.htm).

## **Windows deployment**

Tableau recommends installing the Bridge client on a computer behind your firewall. Run only one Bridge client per computer, and configure it in Service mode. Do not run multiple clients on the same machine. This includes signing in from separate Windows user accounts or using different Tableau Cloud accounts. Doing so destabilizes the client and triggers unexpected service terminations.

**Note:** If multiple clients are running under different Windows user accounts, Tableau Cloud lists each as a separate client by appending a number to the machine name (such as MYPC\_1), and both may show as Connected. If you observe this, sign out and close Bridge on all secondary user accounts to avoid conflicts with your **Service mode** deployment.

- Microsoft Windows 10 or later, 64-bit
- Windows Server 2016, Windows Server 2019, Windows Server 2022
    
    **Note**: Windows Server 2025 is not yet supported. For more information, see the Product Knowledge Article, [Tableau Server Is Not Compatible With Windows Server 2025](https://help.salesforce.com/s/articleView?id=004811287&type=1).
- CPUs must support SSE4.2 and POPCNT instruction sets

For more information, see [Windows Client requirements](https://help.tableau.com/current/online/en-us/to_bridge_client.htm#reqs)

### Disk space planning for Windows

The primary concern for disk space planning when deploying Tableau Bridge on Windows is to ensure adequate free space is available on the system drive (typically C:), regardless of where the Tableau Bridge application is installed:

- Default behavior: Unlike Tableau Server, which moves all its files to the chosen installation drive, the Tableau Bridge Client uses the default Windows profile settings of the user running it.
- Location of utilization: The significant disk space required for extract refreshes is consumed by the temporary (TEMP/TMP) files and the My Tableau Bridge Repository folder.
- System drive dependency: Unless the Windows administrator has explicitly changed the user's default profile settings, the TEMP directories and user profiles will reside on the system drive (e.g., C:), even if the Bridge Client is installed on a separate drive (e.g., D:).

Always confirm that the system drive (C:) has sufficient free disk space to handle the temporary files generated during extract creation, as this is the default location for the TEMP/TMP folders.

### Required accounts for Windows

There are two types of accounts that your Bridge deployment requires: a Windows service account and a Tableau Cloud account.

**Windows services account**

Bridge clients can run in one of two modes: Application or Service. To run the client in Service mode, a Windows services account, with "log on as user" privilege is required. Service mode allows the client to run continuously without a dedicated logged-on user. Service mode is recommended to support 1) data sources or virtual connections with live connections to private network data, and 2) load balancing (pooling) of clients. For more information about each mode, see [About the Bridge Client](https://help.tableau.com/current/online/en-us/to_bridge_client.htm).

**Note:** We recommend that no more than 10 clients run under a single Windows services account.

**Tableau Cloud account**

Tableau Cloud authenticates the client by the user that is signed in to and managing the client. Therefore, a Tableau Cloud site admin account is necessary to perform certain management tasks, like adding or removing a client from a pool, both on the client and Tableau Cloud site.

One of the following site roles is required to manage Bridge:

- Site Administrator Creator
- Site Administrator Explorer

The non-administrator site roles, Creator and Explorer can publish data sources, refresh data, and use Bridge to facilitate the live and extract connections between Tableau Cloud and private network data. The Creator or Explorer role and Data Management is required to publish virtual connections and refresh data with Bridge.

#### Scheduling capacity

Because Bridge clients can easily be connected and disconnected, you can leverage scripts to schedule Bridge capacity (that is, the number of running client machines) in advance of anticipated data freshness workloads.

For example, if your Bridge clients run on virtual machines on AWS, the following AWS resources can help you get started with scheduling: 

- [AWS Instance Scheduler](https://docs.aws.amazon.com/solutions/latest/instance-scheduler/welcome.html)
- [How do I stop and start my instances using the AWS Instance Scheduler?](https://aws.amazon.com/premiumsupport/knowledge-center/stop-start-instance-scheduler/)
- [How do I stop and start Amazon EC2 instances at regular intervals using Lambda?](https://aws.amazon.com/premiumsupport/knowledge-center/start-stop-lambda-cloudwatch/)

### New Bridge deployment on Windows

To deploy Bridge, do the following:

1. For each machine, log on using your Windows services account, and install the latest client.
2. After installation, sign in to the client using your Tableau Cloud site admin credentials to ensure that the client is [running under Service mode](https://help.tableau.com/current/online/en-us/to_bridge_client.htm) (on by default).
3. Open a browser, sign in to Tableau Cloud using your site admin credentials and go to the Bridge settings page to ensure:
    
    1. [Installed clients are properly linked to the site.](https://help.tableau.com/current/online/en-us/to_enable_bridge_live_connections.htm#step-1-ensure-clients-can-connect-to-the-site)
    2. [Clients are part of the client pool.](https://help.tableau.com/current/online/en-us/to_enable_bridge_live_connections.htm#step-2-enable-pooling)
4. [Monitor](https://help.tableau.com/current/online/en-us/to_enable_bridge_live_connections.htm#monitor-data-freshness-tasks) the Bridge live queries using the Bridge Connected Data Sources admin view, and refresh jobs from the Jobs page on Tableau Cloud.

## Upgrade an existing Bridge deployment

As with previous releases, the enterprise improvements in this release are designed to complement your existing Bridge deployment. As with other deployments, we recommend the following steps below.

**Notes:** 

- Sites with default pools can’t be configured to access a specific private network. To reduce the scope of access of this pool and to enable more advanced scheduling capabilities, we recommend you create new pools and map them to specific domains. For more information, see [Step 2: Configure a pool](https://help.tableau.com/current/online/en-us/to_enable_bridge_live_connections.htm#step2).
- Because Bridge pools are mapped to and refresh data from specific domains, we strongly recommend that extract data sources that contain connections to multiple domains be updated in one of the following ways:
    
    - Consolidate underlying data locations so that the connections are in the same domain
    - Change the connection type of each connection to use live query
    - Convert each connection to a data source
    - Configure project-scoped Routing Rules to direct traffic across domains. For more information, see [Manage Routing Rules.](https://help.tableau.com/current/online/en-us/routing_rules.htm)
- When using 1) Tableau Desktop on a Mac, 2) publishing a file-based data source from a Windows network file share, and then 3) configuring a Bridge refresh schedule, the refreshes will fail. If this file-based data source is business critical resource for your organization, consider configuring a Bridge legacy schedule instead. For more information, see [Set up a Bridge legacy schedule](https://help.tableau.com/current/online/en-us/to_sync_schedule.htm#Set).
- Existing data sources, including all file-based data sources that are already configured with Bridge legacy schedules and associated with specific clients will continue to run as expected. **Important:** Support for Bridge legacy schedules will be removed in version 2025.2. To ensure a smooth transition, we recommend you use Bridge refresh schedules. For more information, see [Migrate from Bridge legacy to Bridge refresh schedules](https://help.tableau.com/current/online/en-us/to_sync_schedule.htm#migrate).

### Upgrade steps

1. Add new clients.
2. Create new pools, map domains to a pool, and assign version clients to pools.
    
    Follow the procedures described in [Step 2: Configure a pool](https://help.tableau.com/current/online/en-us/to_enable_bridge_live_connections.htm#step2), [Step 3: Configure Routing Rules for your pools](https://help.tableau.com/current/online/en-us/to_enable_bridge_live_connections.htm#step3), and [Step 4: Add clients to a pool](https://help.tableau.com/current/online/en-us/to_enable_bridge_live_connections.htm#step4).
3. If you have Bridge legacy schedules, request data source owners to convert the (legacy) schedules. See [Migrate from Bridge legacy to Bridge refresh schedules](https://help.tableau.com/current/online/en-us/to_sync_schedule.htm#migrate-from-bridge-legacy-to-online-schedules).
    
    > [!IMPORTANT]
    > 
    > We recommend that data source owners begin the process by converting refresh schedules for extract data sources that are least critical to daily business. This is because converting Bridge legacy to Bridge refresh schedules will immediately delete the existing refresh schedules.
4. Upgrade existing clients. For more information, see [Install Bridge](https://help.tableau.com/current/online/en-us/to_bridge_install.htm#upgrade).
5. Add existing clients to a pool.

After upgrade, ensure the upgraded clients are running as a Window service and then add those clients to the pool. For more information, see [Step 4: Add clients to a pool](https://help.tableau.com/current/online/en-us/to_enable_bridge_live_connections.htm#step4).

## Other articles in this section
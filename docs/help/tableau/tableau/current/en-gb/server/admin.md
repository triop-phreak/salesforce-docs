---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: eee9ec779d9e0d9e4c62ad7fb857e108e76541c206fa94a7a575c47e3bedc068
title: Server Administrator Overview
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server/admin.md
canonical_url: https://help.tableau.com/current/server/en-gb/admin.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8e11f34b8e9e9789430946a78b09f4da7577f45a462cd883fe90ec9ee0240edf
description: Overview of planning, deploying, tuning, and managing Tableau Server within your IT infrastructure.
---
[Skip to main content](#main-content)

# Server Administrator Overview

Tableau Server on Windows integrates with a number of components in your IT infrastructure to provide a unique self-service data analytics culture for your users. It's important that you, as a server administrator, understand how Tableau Server fits into your IT infrastructure.

The topics in this section provide information on planning, deploying, tuning and managing Tableau Server.

If you are deploying Tableau Server as part of a broader effort to transform your organisation into a data-driven culture, see [Tableau Blueprint](https://help.tableau.com/current/blueprint/en-gb/bp_overview.htm). Tableau Blueprint is a step-by-step guide to becoming a data-driven organisation, whether your organisation is new to modern, self-service analytics or you’ve already deployed and need to broaden, deepen and scale the use of data.

This topic provides a brief overview of how to think about Tableau Server and how it interacts with your existing IT infrastructure.

Looking for Tableau Server on Linux? See [Server Administrator Overview.](https://help.tableau.com/current/server-linux/en-gb/admin.htm "Opens topic in a new browser tab")

## Validating your server deployment plan

Before you commit to installing a new Tableau Server deployment in your organisation, be sure to carefully evaluate your options. For most organisations, Tableau Cloud will provide a more reliable, performant and cost-effective analytics solution when compared to self-hosting Tableau Server. For information about the viability of Tableau Cloud for your organisation, review this blog post, [Should I move my analytics to the cloud?](https://www.tableau.com/en-gb/blog/should-i-move-my-analytics-cloud)

Already running Tableau Server and want to migrate to Tableau Cloud? See [Tableau Cloud Manual Migration Guide](https://help.tableau.com/current/guides/migration/en-gb/emg_intro.htm).

## Architectural overview

Tableau Server is a collection of processes that work together to provide a full self-service analytic platform for your users. The following diagram shows a high-level architectural view of Tableau Server.

![A diagram of Tableau Server deployment options, illustrating components such as data and analytics services.](/tableau/current/en-gb/server/en-gb/Img/server_admin_intro_arch.png)

Multiple server processes (shown in blue above) work together to provide services at various tiers. The Gateway process is the component that redirects traffic from all Tableau clients to the available server nodes in a cluster.

Data Services is a logical grouping of services that provide data freshness, shared meta data management, governed data sources and in-memory data. The underlying processes that power Data Services are the Backgrounder, Data Server and Data Engine processes.

Analytics Services, composed of the VizQL and Cache Server processes, provide user-facing visualisation and analytics services and caching services.

Sharing and Collaboration, and Content Management Service are powered by the Application Server process. Core Tableau Server functionality such as user login, content management (projects, sites, permissioning, etc.) and administration activities are provided by the Application Server process.

All of the above services use and rely on the Repository process, which contains structured relational data like metadata, permissions, workbooks, data extracts, user info and other data. The File Store process enables data extract file redundancy across the cluster and ensures extracts are locally available on all cluster nodes. Under heavier loads, extract files are available locally across the cluster for faster processing and rendering.

Tableau’s architecture is flexible, allowing you to run the platform just about anywhere. You can install Tableau Server on-premises, in your private cloud or data centre, on Amazon EC2, on Google Cloud Platform or on MS Azure. Tableau analytics platform can also run atop virtualisation platforms. We recommend you follow the best practices for each virtualisation platform to ensure the best performance from Tableau Server.

## Tableau and your data

When you install Tableau Server into your organisation, it becomes a core component of the analytics pipeline to the data your users need. It's important to understand how Tableau Server interacts with your business data. Specifically, Tableau Server can store extracts of data in your organisation. It can also connect to live data sources. How you choose to provide the data to your Tableau users is informed by a number of variables: data source type, user scenario, performance and access requirements, and infrastructure conditions.

Tableau Server has not been architected as a data warehouse server where static, native data files are housed. In fact, using Tableau Server as a traditional data warehouse is a poor use of your investment. Rather, when it comes to data storage, we recommend hosting optimised data extracts on Tableau Server. While a data extract is often a subset of a larger data source in your organisation, you can also create extracts for data sources that are overtaxed during work hours by [scheduling the extract refresh](https://help.tableau.com/current/server/en-gb/publish.htm) for off-hours.

Extracts are also useful for modelling data or to enable highly-performant visualisation authoring. For example, to improve visualisation authoring and interaction performance you may optimise extracts by filtering the source data to the essential fields for a given department or project. Extracts can be resource intensive. If your organisation plans to make heavy use of extracts, review the topic, [Optimise for Extracts](https://help.tableau.com/current/server/en-gb/perf_optimize_extracts.htm).

Tableau Server also provides direct, authorised access to live data sources, allowing users to build and run complex filtered queries against a variety of connected data sources. For this scenario, Tableau requires highly performant network access to the data sources in your organisation and to those in the cloud. Tableau Server and the target data sources also need to be properly sized to handle the processing load required by high-volume, complex data operations. You can optimise performance for live data connections with caching configurations and specifying initial SQL commands.

## User access

Tableau Server is also a web-based collaboration platform, where users connect to share, view and interact with data visualisations and data sources from a variety of devices. This means that Tableau Server must be accessible to Tableau users within your local protected network. You can also extend access to data visualisations to Tableau Desktop, Tableau Mobile and authenticated web users outside your organisation.

Tableau Server integrates with the following user [authentication](https://help.tableau.com/current/server/en-gb/security_auth.htm) solutions: Active Directory, SAML, OpenId and Kerberos.

## Where should I install Tableau Server in my network?

Because of the highly-sensitive nature of most data that organisations manage with Tableau Server, and because Tableau Server requires access to internal data stores, Tableau Server must be run inside a protected network. Authenticated access from the internet is configured to connect to Tableau Server through a [reverse proxy](https://help.tableau.com/current/server/en-gb/proxy.htm) or a VPN solution.

![A diagram that illustrates how data moves from the internet to Tableau through a network.](/tableau/current/en-gb/server/en-gb/Img/server_admin_intro_network.png)

Some organisations embed Tableau views in public webpages, or, for internal users, on generic web servers on the internal network.

Tableau Server can be configured to support such scenarios with either authenticated or anonymous access. For authorised access, where users can only view underlying data to which they have permission, you can configure trusted tickets with a generic web server. In this scenario, Tableau Server authorises access to the underlying data in an embedded view. This scheme enables you to host interactive data visualisations on a web server in a DMZ or outside the protected network.

Anonymous access to embedded Tableau views requires that you enable ‘[guest user](https://help.tableau.com/current/server/en-gb/users_guest.htm)’ for Tableau Server. Guest user also requires that you license Tableau Server according to the number of cores you are running, rather than a named-user (interactor) model.

## Sizing and scalability

Depending on the size and data usage in your organisation, you can scale Tableau Server up or out. As you scale your server, you can also selectively allocate resources to meet your data needs and user needs.

When you scale up Tableau Server, you add hardware resources to a single server. For example, you might increase the memory and processing power of the computer running Tableau Server.

When you scale out Tableau Server, you add computers (or nodes). To create a highly available deployment with failover, you need at least three nodes. For example, you might run most CPU-intensive server processes on two nodes and use the third node for the gateway and coordination controller services.

Whether you scale up or scale out, you can selectively allocate resources by configuring the number and type of server processes that run. If your organisation has a lot of data and creates a lot of data extracts, you can increase the number of processes that are dedicated to refreshing and storing extracts. Alternatively, if your organisation wants to optimise for heavy user loads, you can increase the number of processes dedicated to responding to user requests. Additionally, you can integrate Tableau Server into industry-standard network load balancers to further optimise your server for user requests.

## Tableau Server management model

Tableau Server has been designed to support a management scheme with two high-level administrators: server administrator and site administrator. In small organisations, these roles may be assumed by the same person or team, but in larger organisations, the roles often diverge.

In this model, server administrators are IT professionals who maintain and deploy heterogeneous server solutions. Essential areas for server administrators may include networking, hardware tuning and maintenance, security and access, and managing users and directory services. The tools and documentation that we deliver with Tableau Server for the server administrator support these core server IT areas.

Site administrator, on the other hand, is an administrative role specific to Tableau Server or Tableau Cloud deployments. The Tableau site administrator is fundamentally concerned with data content. The site administrator manages users and their access to projects, workbooks and data sources. To learn about sites and how to plan your deployment for them, see [What is a site](https://help.tableau.com/current/server/en-gb/sites.htm)

## Administrative roles

In some small organisations, a single administrator may manage the entirety of Tableau Server. But for bigger enterprise organisations, Tableau Server usually requires at least three administrative roles for management at scale.

### Tableau Server administrator

The Tableau Server administrator has access to administrative pages for creating and editing sites, adding users and setting roles, and many content-related tasks after the Tableau Server installation is complete. The Tableau Server administrator also creates and manages other server and site administrators, who in turn may manage sites, user groups and projects.

For information about signing in to Tableau Server as a Tableau Server administrator, see [Sign in to the Tableau Server Admin Area](https://help.tableau.com/current/server/en-gb/sign_in_server_admin.htm).

### TSM administrator

Tableau Services Manager (TSM) is a tool that gives server administrators command-line and web-based options for installing, upgrading, configuring and maintaining Tableau Server. The TSM administrator installs the server and performs server-related administrative task like backing up server data, restoring backups, creating log archives and managing multi-node clusters.

The TSM administrator must be an administrator on the local computer. See [Sign in to Tableau Services Manager Web UI](https://help.tableau.com/current/server/en-gb/sign_in_tsm.htm)..

Common tasks performed by the TSM administrator include:

- Initial configuration of Tableau Server after installation
- Ongoing configuration management, including editing settings and changing the server topology
- Running administrative tasks such as backup, restore and ziplogs

To learn more about TSM, see [Tableau Services Manager Overview](https://help.tableau.com/current/server/en-gb/tsm_overview.htm).

### Tableau portal administrator

An important administrative role in a Tableau Server deployment is the Tableau customer portal administrator. The portal administrator manages licensing and the associated keys for the Tableau deployment. As the portal administrator, your first step is to purchase licences on the [Tableau Customer Portal](http://customer.tableausoftware.com/). When you purchase licences, the portal will return corresponding product keys. To renew your licence, visit the [Tableau renewal](https://www.tableau.com/en-gb/support/renew) web page.

Tableau has a number of products (Tableau Desktop, Server, Prep Builder and more). Each of the Tableau products require that you activate licences by updating the Tableau software with the product keys that are purchased and stored on the Tableau Customer Portal. As the administrator who is tasked with activating Tableau licences, it important that you understand the relationship between licences and keys. See [Understanding Licence Models and Product Keys](https://help.tableau.com/current/server/en-gb/license_product_keys.htm).

## Management tools

Tableau Server includes a number of toolsets for managing the system:

- **Tableau Server administrator page**: This is the web-based administrative site that is installed on each Tableau Server instance. Tasks performed on the administrator page are day-to-day tasks for both server and site administrators. Server-related tasks include creating sites and site administrator accounts, optionally importing users, setting up synchronisation with directory services, setting up extract refresh schedules, monitoring server performance and usage, and other global settings.
    
    Site-related tasks include managing content and assign permissions, running extract refreshes, create groups and projects, monitoring site activity, optionally adding users and other content-related tasks.
    
    See [Navigate the Admin Areas of the Tableau Web Environment](https://help.tableau.com/current/server/en-gb/navigate_admin_settings.htm).
    
    Permissions required for the Tableau Server administrator page are based on site roles. The site roles are generated and managed by Tableau Server.
- [tsm Command Line Reference](https://help.tableau.com/current/server/en-gb/tsm.htm) - This is the primary interface for server-wide configurations. Many configurations made with TSM CLI are rarely revisited after initial configuration. For example: SSL, subscriptions, data caching, service account, SMTP alerting, user authentication and single-sign on configuration are all performed with TSM CLI.
- You can also [Sign in to Tableau Services Manager Web UI](https://help.tableau.com/current/server/en-gb/sign_in_tsm.htm).
- **[tabcmd](https://help.tableau.com/current/server/en-gb/tabcmd.htm)**: You can use the tabcmd command-line utility on a Windows or Linux computer to create scripts to automate administrative tasks on your Tableau Server sites. For example, use tabcmd for creating or deleting users, projects and groups.
- **[REST API](https://community.tableau.com/s/topic/0TO4T000000QFAxWAO/rest-api)**: With the Tableau Server REST API you can manage and change Tableau Server resources programmatically, via HTTP. The API gives you simple access to the functionality behind the data sources, projects, workbooks, site users and sites on a Tableau server. You can use this access to create your own custom applications or to script interactions with Tableau Server resources.

## Security

As an application server connecting to data that may be highly-sensitive, Tableau Server supports and implements a number of industry security standards. Our server admin documentation includes best practices and implementation for user authentication, authorisation, data security and network security. While our default installation is secure by design, we also recommend following the [security hardening checklist](https://help.tableau.com/current/server/en-gb/security_harden.htm) to further lock down your deployment.

For more information about security audit compliance, vulnerability reporting and other security resources, visit [http://www.tableau.com/en-gb/security](http://www.tableau.com/en-gb/security).
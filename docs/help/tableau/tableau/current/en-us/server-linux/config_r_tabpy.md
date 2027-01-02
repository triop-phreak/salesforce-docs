---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 57d662f5ff4830a42e960f8bc752d12c605fca899062b1e338fa27a1192f39d3
title: Configure Connections with Analytics Extensions
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server-linux/config_r_tabpy.md
canonical_url: https://help.tableau.com/current/server-linux/en-us/config_r_tabpy.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d971cdac148b1a2e74cb6c2ebff5d04863270532b0d59bea9ca61ee719d2881e
description: Configure analytics extension connections for R, Python, and Einstein Discovery in Tableau Cloud.
---
[Skip to main content](#main-content)

# Configure Connections with Analytics Extensions

Tableau supports a set of functions that your users can use to pass expressions to analytics extensions for integration with R, Python, and Einstein Discovery.

**Note**: You can use R and Python scripts to perform complex cleaning operations in your Tableau Prep flows, but configuration and functionality supported can be different. For information see [Use R and Python Scripts in your Flow](https://help.tableau.com/current/prep/en-us/prep_scripts.htm) in the Tableau Prep help.

This topic describes how to configure sites on Tableau Server with analytics extensions.

Because Tableau Server provides an authentication mechanism, it can be more secure to expose analytics extensions functionality to users through Tableau Server than in Tableau Desktop.

For more information about user scenarios and configuring Tableau Desktop or Tableau Cloud, see [Pass Expressions Analytics Extensions](https://help.tableau.com/current/pro/desktop/en-us/r_connection_manage.htm), in the _Tableau Desktop and Web Authoring Help_.

The configuration steps in this article are specific to Workbooks. For information about how you can use R and Python scripts to incorporate predictive modeling data into your flow, see [Use R and Python scripts in your flow](https://help.tableau.com/current/prep/en-us/prep_scripts.htm) in the _Tableau Prep Help_.

## Server SSL

To configure SSL for analytics extensions, you must install a valid certificate on the computer running Tableau Server. The certificate must be trusted by the computer running Tableau Server. The certificate Subject field or one of the SAN entries on must exactly match the URI of the analytics extensions service configuration.

## Enable analytics extensions

Before you configure extensions, you must enable analytics extensions server-wide.

1. [Sign in to the Tableau Server Admin Area](https://help.tableau.com/current/server-linux/en-us/sign_in_server_admin.htm).
    - If you only have a single site (default) on your server, click Settings, and then go to Step 2.
    - If you have multiple sites on your server:
        1. Under All Sites, click Manage all sites.
        2. Click the Extensions tab.
2. Scroll to Analytics Extensions, select Enable analytics extensions, and then click Save.
    
    ![Analytics Extensions options shown with the Enable Analytics Extensions check box selected.](/tableau/current/en-us/server-linux/en-us/Img/analytics-extension-server.png)

## Configure analytics extensions settings

1. [Sign in to the Tableau Server Admin Area](https://help.tableau.com/current/server-linux/en-us/sign_in_server_admin.htm).
2. On the Settings page, click the Extensions tab and then scroll to Analytics Extensions. (On multi-site deployments of Tableau Server, navigate to the site where you want to configure analytics extensions, and then click Settings\>Extensions.)
3. **Multi-site deployments only**: you must enable Analytics Extensions on each site. Under Analytics Extensions, select Enable analytics extensions for site.
4. Under Analytics Extensions, click Create new connection.
5. In the New Connection dialog, click the connection type you want to add, then enter the configuration settings for your analytics service:
    
    ![New Connection dialog shown with four options for connection type selections: TabPy, Einstein Discovery, RServe, and Analytics Extensions API.](/tableau/current/en-us/server-linux/en-us/Img/analytics-extension-site-cx-type.png)
6. The options you need to configure depend on the connection type you choose:
    
    - For an Einstein Discovery connection, click Enable.
    - For TabPy, Rserve, and Analytics Extensions API connections, enter the following information:
        - Connection Name (Required): Specify the server type you are connecting to. RSERVE supports connections to R using the Rserve package. TABPY supports connections to Python using TabPy, or to other analytics extensions.
        - Require SSL (Recommended): Select this option to encrypt the connection to the analytics service. If you specify a `HTTPS` URL in the Hostname field, then you must select this option.
        - Hostname (Required): Specify the computer name or URL where the analytics service is running. This field is case sensitive.
        - Port (Required): Specify the port for the service.
        - Sign in with a username and password (Recommended): Select this option to specify user name and password that is used to authenticate to the analytics service.
    
    **Important:** Beginning with version 2026.3.0 new Rserve connections default to HTTP instead of TCP. You can still configure Rserve connections over TCP and while there is currently no depreciation date for TCP connections, these _will_ eventually be deprecated.
    
    Once deprecated, all connections to Rserve will require HTTP. We recommend that you migrate your existing Rserve TCP connections to HTTP before deprecation. If you do this now you will not need make any additional changes once Rserve TCP is fully deprecated. For details on how to switch an existing Rserve connection from TCP to HTTP, see
7. Click Create.

### Edit or delete an analytics extension connection

To edit or delete a configuration, navigate to Analytics Extensions on the Extensions tab of your site.

![Edit and Delete icons highlighted in the Analytics Extensions options.](/tableau/current/en-us/server-linux/en-us/Img/analytics-extension-edit-delete.png)

Click the Edit or Delete icon and follow the prompts to change the configuration.

## Client requirement: Intermediate certificate chain for Rserve external service

You must install a full certificate chain on Tableau Desktop computers (Windows and Mac) that are connecting to a Rserve external connection through Tableau Server. This requirement is due to how Rserve manages the handshake on secure connections.

Importing a root certificate on the Tableau Desktop is not sufficient, the entire certificate chain must be imported onto the client computer.

## Script errors

Tableau cannot verify that workbooks that use an analytics extension will render properly on Tableau Server. There might be scenarios where a required statistical library is available on a user's computer but not on the analytics extension instance that Tableau Server is using.

A warning will be displayed when you publish a workbook if it contains views that use an analytics extension.

This worksheet contains external service scripts, which cannot be viewed on the target platform until the administrator configures an external service connection.

## Determining analytics extensions usage

Beginning with version 2021.2, analytics extensions configurations are mapped at the workbook level. This allows administrators to use custom views to query the Tableau Repository and determine which workbooks are using which extensions, and how often they are used.

To do this you need to join the workbook connections table to tables showing workbook usage. For details about creating and using custom administrative views, see [Collect Data with the Tableau Server Repository](https://help.tableau.com/current/server-linux/en-us/perf_collect_server_repo.htm) and [Create Custom Administrative Views](https://help.tableau.com/current/server-linux/en-us/adminview_postgres.htm).

## Other articles in this section
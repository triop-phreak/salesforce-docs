---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5e826bb8f1c7fdec3d8a61080565868b1ab3ca7ca038233075e3ebcf97309255
title: Configure Connections with Analytics Extensions
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/online/config_r_tabpy.md
canonical_url: https://help.tableau.com/current/online/en-gb/config_r_tabpy.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f781826f69a6351b53faaf6e08ecceddb0b0ef914e9763897947c778a5dc05cd
description: Configure analytics extension connections for R, Python, and Einstein Discovery in Tableau Cloud.
---
[Skip to main content](#main-content)

# Configure Connections with Analytics Extensions

Analytics extensions allow you to extend Tableau dynamic calculations in a workbook with languages like R and Python, with Einstein Discovery, and with other tools and platforms. These settings endpoints enable you to configure analytics extensions on your site in Tableau Cloud. For more information, see [Analytics Extensions API](https://tableau.github.io/analytics-extensions-api/).

For more information about user scenarios and configuring analytics connections in Tableau Desktop or for web authoring, see [Pass Expressions with Analytics Extensions](https://help.tableau.com/current/pro/desktop/en-gb/r_connection_manage.htm), in the _Tableau Desktop and Web Authoring Help_.

**Note:** Beginning in June 2021, you can create multiple analytics extensions connections for a site, including multiple connection for the same type of extension (you are presently limited to a single Einstein Discovery analytics extension for each site). For details, see [Tableau Cloud Release Notes](https://help.tableau.com/current/online/en-gb/whatsnew_online.htm#2021-2-multiple-analytics-ext-per-TOLsite).

This topic describes how to configure sites on Tableau Cloud with analytics extensions.

## Security requirements and configuration

For increased security, Tableau Cloud requires an encrypted channel and authenticated access to the external services used for analytics extensions.

### Certificate

The server running the external service for analytics extensions must be configured with a valid TLS/SSL certificate from a trusted 3rd party certificate authority (CA). Tableau Cloud will not establish a connection with external servers that are configured with a self-signed certificate, a certificate from a private PKI or a certificate that is not trusted by an established third-party CA.

### Allowlist firewall configuration

Many organisations deploy a firewall that requires allowlist exceptions for known hosts outside the network. In this scenario, you will need to specify two Tableau Cloud IP addresses as exceptions. The Tableau Cloud IP addresses used for connections to analytics extensions servers are `44.224.205.196` and `44.230.200.109`.

## Configure analytics extensions settings

1. Sign in to Tableau Cloud as a site administrator.
2. Click Settings.
3. On the Settings page, click the Extensions tab and then scroll to Analytics Extensions.
4. Select Enable analytics extensions for site.
5. Click Create new connection.
6. In the New Connection dialog, click the connection type you want to add, then enter the configuration settings for your analytics service:
    
    ![New Connection dialog shown with four options for connection type selections: TabPy, Einstein Discovery, RServe and Analytics Extensions API.](/tableau/current/en-gb/online/en-gb/Img/analytics-extension-site-cx-type.png)
7. The options you need to configure depend on the connection type you choose:
    
    - For an Einstein Discovery connection, click Enable.
    - For TabPy, Rserve and Analytics Extensions API connections, enter the following information:
        - Connection Name: Specify the server type you are connecting to. RSERVE supports connections to R using the Rserve package. TABPY supports connections to Python using TabPy, or to other analytics extensions.
        - Require SSL: Select this option to encrypt the connection to the analytics service. If you specify a `HTTPS` URL in the Hostname field, then you must select this option.
        - Hostname: Specify the computer name or URL where the analytics service is running. This field is case sensitive.
        - Port: Specify the port for the service.
        - Sign in with a username and password: Select this option to specify username and password that is used to authenticate to the analytics service.
    
    **Important:** Beginning with version 2026.3.0 new Rserve connections default to HTTP instead of TCP. You can still configure Rserve connections over TCP and while there is currently no depreciation date for TCP connections, these _will_ eventually be deprecated.
    
    Once deprecated, all connections to Rserve will require HTTP. We recommend that you migrate your existing Rserve TCP connections to HTTP before deprecation. If you do this now you will not need make any additional changes once Rserve TCP is fully deprecated. For details on how to switch an existing Rserve connection from TCP to HTTP, see
8. Click Save.

### Edit or delete an analytics extension connection

To edit or delete a configuration, navigate to Analytics Extensions on the Extensions tab of your site.

![Edit and Delete icons highlighted in the Analytics Extensions options.](/tableau/current/en-gb/online/en-gb/Img/analytics-extension-edit-delete.png)

Click the Edit or Delete icon and follow the prompts to change the configuration.

## Script errors

Tableau cannot verify that workbooks that use an analytics extension will render properly on Tableau Cloud. There might be scenarios where a required statistical library is available on a user’s computer but not on the analytics extension instance that Tableau Cloud is using.

A warning will be displayed when you publish a workbook if it contains views that use an analytics extension.

This worksheet contains external service scripts, which cannot be viewed on the target platform until the administrator configures an external service connection.

## Other articles in this section
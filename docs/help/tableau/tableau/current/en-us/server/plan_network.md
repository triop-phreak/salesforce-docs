---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fde612db48de733b9144d8bb9fd186e2d4cc417354f0c64298419155cfab7f8d
title: Communicating with the Internet
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server/plan_network.md
canonical_url: https://help.tableau.com/current/server/en-us/plan_network.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 06b868f5821bcd733463b10084a05e4fbe5a4d1d67bbc2dccf42bec54bed9514
description: Understand how Tableau Server communicates with the internet through proxies.
---
[Skip to main content](#main-content)

# Communicating with the Internet

In most enterprises, Tableau Server needs to communicate with the internet. Tableau Server was designed to operate inside a protected internal network. Do not set up Tableau Server directly on the internet or in a DMZ. Instead, communications between your network and the internet should be mediated using proxy servers. If the computer running Tableau Server cannot access the internet directly, then you may need to deploy forward proxy servers to mediate traffic from inside the network to targets on the internet. Tableau Server doesn't support pass-through or manual proxy authentication.

For inbound traffic, we recommend running Tableau Server behind reverse proxy servers.

**Note:** For Tableau Desktop\-specific requirements, see [Tableau Desktop internet access requirements](https://help.tableau.com/current/desktopdeploy/en-us/desktop_deploy_proxy.htm).

## How Tableau communicates with the internet

Tableau Server requires outbound access to the internet for these scenarios:

- Working with maps. Tableau uses map data that is hosted externally.
    
    Tableau Server needs to connect to the following internet locations with port 443 to use maps:
    
    - mapsconfig.tableau.com
    - api.mapbox.com
    
    If Tableau cannot make these connections, maps may fail to load.
    
    You can test connectivity by accessing each of those addresses in a browser: `[https://mapsconfig.tableau.com/v1/config.json](https://mapsconfig.tableau.com/v1/config.json)` and `[https://api.mapbox.com/](https://api.mapbox.com/)` will prompt you to download a json file.
    
    If you use a proxy to connect to the internet and are unable to connect to `api.mapbox.com`, see [Working with firewalls](https://docs.mapbox.com/help/troubleshooting/firewalls/) on the Mapbox website.
    
    For Tableau Server version 2019.1 and earlier, see the documentation for your version: [Tableau Help](https://www.tableau.com/support/help)
- Connecting to the Tableau send-logs server.
    
    You can upload log files to Tableau when working with Support. See [`tsm maintenance send-logs`](https://help.tableau.com/current/server/en-us/cli_maintenance_tsm.htm#tsmSendLogs). To successfully upload files to Tableau, your Tableau Server must be able to communicate with the send-logs server on port 443:
    
    - report-issue.tableau.com:443
    - crash-artifacts-747369.s3.amazonaws.com
    - s3-us-west-2-w.amazonaws.com
    - s3-w-a.us-west-2.amazonaws.com
- Sending Basic Product Data.
    
    The domain, prod.telemetry.tableausoftware.com, is used by Tableau to receive the Basic Product Data about process launch and shutdown. It is also used for the more general Product Usage Data.
    
    Traffic to this domain will occur on port 80 (for initial registration of our Product Data clients) and on port 443 (for all subsequent traffic).
    
    prod.telemetry.tableausoftware.com:80
    
    prod.telemetry.tableausoftware.com:443
- Licensing. Tableau products connect to the internet to activate product keys. Unless you activate Tableau software with the [Offline Activation Tool](http://www.tableau.com/support/activation), all Tableau products must have access to the internet to validate licenses. Specifically Tableau requires internet access during the following licensing operations: activation, deactivation, and on the refresh maintenance date. For more information about these operations, see [Manage Licenses](https://help.tableau.com/current/server/en-us/license_manage.htm).
    
    Tableau Server needs to connect to the following internet locations when activating product keys, registering the product, and authenticating with Tableau licensing services.
    
    - atr.licensing.tableau.com:443
    - licensing.tableau.com:443
    - register.tableau.com:443
    - crt.rootca1.amazontrust.com
    - crt.sca0a.amazontrust.com
    - crt.sca1a.amazontrust.com
    - crt.sca2a.amazontrust.com
    - crt.sca3a.amazontrust.com
    - crt.sca4a.amazontrust.com
    - \*.digicert.com
    - ocsp.\*.amazontrust.com
    - crl.\*.amazontrust.com
    - crt.rootg2.amazontrust.com
    
    Requests to the above domains may be on port 80 or 443. Port 80 is used for certificate validation (revocation, certificate chain, etc). Port 443 is used for SSL connections.
    
    Requests to the `ocsp.*.amazontrust.com` and `crl.*.amazontrust.com` domains are managed by Amazon for certificate revocation information. See [ACM certificate characteristics](https://docs.aws.amazon.com/acm/latest/userguide/acm-certificate.html) for more information. We recommend that you install the Amazon root certificates in the certificate trust store on the computer running Tableau. To download and install the Amazon root certificates, see [Certificate Authorities](https://www.amazontrust.com/repository/#cas) on the Amazon Trust Services web site.
    
    If Tableau Server cannot make a connection while attempting to activate its license, you will be prompted to do an offline activation.
    
    To diagnose connectivity to Tableau's licensing server, paste the following URL into a browser or at a curl command prompt on the Tableau Server computer:
    
    `https://atr.licensing.tableau.com/_status/healthz`
    
    If Tableau Server is able to access the licensing server, it displays an "OK" message. Otherwise, an error such as "Can't reach this page" may be displayed. To resolve this issue, work with your networking team to unblock access to atr.licensing.tableau.com:443 on the Tableau Server computer.
    
    Specifically, for deployments where ATR is configured, see [Step 4: Verify proxy settings do not conflict with Windows environment variables](https://help.tableau.com/current/server/en-us/proxy.htm#win-environ-var).
- Working with external or cloud-based data.
    
    Tableau Server needs to connect to the following internet location for Anaplan, Box, Dropbox, Google Drive, Google Sheets, OneDrive, and Snowflake services:
    
    `galop.connectors.tableau.com:443`
- Working with Tableau dashboard extensions.
    
    Tableau Server needs to connect to the following internet location to use Sandboxed dashboard extensions:
    
    `extensions.tableauusercontent.com: 443`
    
    For more information, see [Manage Dashboard and Viz Extensions in Tableau Server](https://help.tableau.com/current/server/en-us/dashboard_extensions_server.htm).
- Working with Slack.
    
    If you are integrating Tableau with a Slack workspace, there are a number of steps you need to take, including adding specific URLs to the Tableau allowlist. These are listed [here](https://salesforce-internal.slack.com/help/urls "Slack URLs for integrating with Tableau"). For complete details on how to do this, see [Integrate Tableau with a Slack Workspace](https://help.tableau.com/current/server/en-us/slack_admin.htm).

Tableau Server can run without internet access. For more information about deploying Tableau Server in organizations without access to the internet, see [Install Tableau Server in a Disconnected (Air-Gapped) Environment](https://help.tableau.com/current/server/en-us/install_air_gapped.htm).

In many enterprises, users also need to access Tableau Server from outside the network (that is, from the internet). For example, in many enterprises, users want to be able to reach Tableau Server from their mobile devices in order to interact with views that are stored on the server. To configure access to Tableau Server from the internet or from mobile devices, you should use a reverse proxy. See [Configuring Proxies and Load Balancers for Tableau Server](https://help.tableau.com/current/server/en-us/proxy.htm).

As a security best practice, do not expose the TSM port (by default, `8850`) to the internet.
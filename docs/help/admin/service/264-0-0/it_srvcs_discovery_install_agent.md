---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 009df8c84f942aeb2b462ccdbf14e3aca9a07cb8bcae1d05b9ece705b00f6600
title: Discovery Agent Installation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_discovery_install_agent.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_discovery_install_agent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1d5e8fda32d087b118a750a3f97548abc9e6bfc39587f9a426a3f30815600c44
description: Keep Configuration Management Database (CMDB) current with hardware and software inventory from Windows, macOS, and Linux hosts. Install discovery agents to collect configuration data and report changes through the Discovery Application. Choose client credentials and an application certificate for programmatic installation, or a registration token for an alternative setup method.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Discovery Agent Installation

Keep Configuration Management Database (CMDB) current with hardware and software inventory from Windows, macOS, and Linux hosts. Install discovery agents to collect configuration data and report changes through the Discovery Application. Choose client credentials and an application certificate for programmatic installation, or a registration token for an alternative setup method.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service that have Discovery enabled.</td></tr></tbody></table>

Install the Discovery Application before you install agents on the hosts that you want to scan. Each agent connects to the application associated with its installation. For more information on the application installation methods, see [Discovery Application Installation](https://help.salesforce.com/s/articleView?id=service.it_srvcs_discovery_install_app.htm&release=264.0.0&type=5 "Keep Configuration Management Database (CMDB) current with asset data collected through agentless scans. Install the Discovery Application on a Windows host to identify systems and configurations across your network without installing software on each device. Choose client credentials or a registration token to register the application with Salesforce.").

Discovery agents support these installation methods:

 
| Installation Method | Description |
| --- | --- |
| Client credentials and application certificate | Install programmatically with an External Client App client ID and secret, and the Discovery Application certificate. The inline-certificate option is recommended. A certificate-file-path option is also available. |
| Registration token | Register the agent with a token copied from the application's Agents tab. Use this alternative for small-scale or one-off installations. The token expires in 24 hours. |

Download the agent package for the operating system of each host. The installation page provides the commands for Windows, macOS, and Linux.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_note.png)

Note The agent and Discovery Application communicate over TCP ports 8190 and 8191. Allow communication on both hosts and verify that the hosts can reach each other. The connection uses mutual TLS (mTLS), with both hosts presenting certificates.

After installation, review agents and their reporting settings from the Discovery Application record. For more information on agent status and scan frequency, see [Manage Discovery Agents](https://help.salesforce.com/s/articleView?id=service.it_srvcs_discovery_manage_agents.htm&release=264.0.0&type=5 "Monitor and configure discovery agents from a single page to keep asset data current and your Configuration Management Database (CMDB) synchronized. Review installed agents, set how often they report, and uninstall agents that are no longer required.").

- **[Install Discovery Agents Using Client Credentials](https://help.salesforce.com/s/articleView?id=service.it_srvcs_discovery_install_agent_creds.htm&release=264.0.0&type=5)**  
    Reduce manual setup when deploying discovery agents across Windows, macOS, and Linux hosts. Use client credentials and the Discovery Application certificate to install agents programmatically and collect inventory data for Configuration Management Database (CMDB), without copying a registration token for each installation.
- **[Install Discovery Agents Using a Registration Token](https://help.salesforce.com/s/articleView?id=service.it_srvcs_discovery_install_agent_token.htm&release=264.0.0&type=5)**  
    Keep Configuration Management Database (CMDB) current with inventory from individual hosts. Use a registration token to connect discovery agents to the Discovery Application during installation on Windows, macOS, or Linux. This alternative supports small-scale or one-off deployments.
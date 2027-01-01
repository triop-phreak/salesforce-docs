---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5dcce32f57cb4f6c12d874e8fff03f2cac38914a77801dd97e4f7d63017cb9c4
title: Agent-based Discovery for Extended Device Coverage
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_discovery_agents.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_discovery_agents.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b502e23aaf8253966282f7be25d21f749d9ce73633cff7cc46da453e6f0a9740
description: Use agent-based discovery to identify and track assets across environments that require installed monitoring. Discovery agents run on individual hosts to collect detailed hardware and software inventory, ensuring continuous and accurate updates to your Configuration Management Database (CMDB).
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Agent-based Discovery for Extended Device Coverage

Use agent-based discovery to identify and track assets across environments that require installed monitoring. Discovery agents run on individual hosts to collect detailed hardware and software inventory, ensuring continuous and accurate updates to your Configuration Management Database (CMDB).

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service that have Discovery enabled.</td></tr></tbody></table>

Agent-based discovery extends visibility to systems that are not always reachable through network scans. By installing lightweight discovery agents on Windows, macOS, or Linux hosts, you can continuously collect configuration data, detect changes, and maintain an up-to-date CMDB.

Agents send the collected data to the Discovery application, which then updates the Configuration Management Database (CMDB) at scheduled intervals. Each agent uses a registration token to do secure data exchange and proper mapping to your Salesforce CMDB and Service Graph instance.

## Secure Agent Communication

The Discovery Agent and Discovery Application communicate over TCP ports 8190 and 8191. Both hosts must allow communication on these ports. The agent and Discovery Application authenticate each other using mutual TLS (mTLS), with both sides presenting certificates.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_example.png)

Example

An IT administrator installs discovery agents across branch office servers and employee laptops that aren’t accessible through the internal network. Software changes, hardware upgrades, and system updates are automatically detected by the agents. The updated asset information is then sent to CMDB without requiring manual scans.

- **[Discovery Agent Installation](https://help.salesforce.com/s/articleView?id=service.it_srvcs_discovery_install_agent.htm&release=264.0.0&type=5)**  
    Keep Configuration Management Database (CMDB) current with hardware and software inventory from Windows, macOS, and Linux hosts. Install discovery agents to collect configuration data and report changes through the Discovery Application. Choose client credentials and an application certificate for programmatic installation, or a registration token for an alternative setup method.
- **[Manage Discovery Agents](https://help.salesforce.com/s/articleView?id=service.it_srvcs_discovery_manage_agents.htm&release=264.0.0&type=5)**  
    Monitor and configure discovery agents from a single page to keep asset data current and your Configuration Management Database (CMDB) synchronized. Review installed agents, set how often they report, and uninstall agents that are no longer required.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1c0c8aed1959f2e52897d183aa48e37b53041c3fa7b90aecf89899e23a9ec0a6
title: Key Terms in Discovery
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_discovery_key_terms.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_discovery_key_terms.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ba7387a10c5165a6fc9defb57b568ab4807302f30346407664e1c0860fd70604
description: Get familiar with essential terms before you start using discovery.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Key Terms in Discovery

Get familiar with essential terms before you start using discovery.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service that have Discovery enabled.</td></tr></tbody></table>

 
| Term | Description |
| --- | --- |
| Discovery Application | A lightweight service installed on a Windows host that performs agentless scans within your network. Discovery application uses native protocols like WMI, SSH, and SNMP to identify and profile devices. For example, installing a discovery application inside your data center to scan subnets for servers and network devices. |
| Discovery Agent | A program deployed on endpoint devices to collect configuration and software data. Agents send the collected data to the Discovery application, which then updates the Configuration Management Database (CMDB). Use agents to scan devices that aren’t reachable through network scans, such as laptops used outside the corporate network. |
| Credential Manager | A secure vault that stores reusable credentials for discovery scans. Credential manager supports SSH, SNMP, WMI, and cloud account credentials. For example, create an AWS credential once and reference it in multiple discovery targets. |
| Credential Type | The protocol or authentication method supported by discovery. Common types include WMI for Windows, SSH for Linux and macOS, SNMP for network devices, and API keys for cloud accounts. |
| Discovery Target | A defined source that discovery scans to collect asset data. Targets can include IP ranges, cloud providers like AWS or Azure, or endpoint management systems like Intune. For example, define a target for your Azure environment to discover all virtual machines under a subscription. |
| Discovery Probe | A prebuilt connector that determines how data is collected from a specific type of target. Each probe uses relevant protocols and queries to identify devices and applications. For example, the AWS cloud discovery probe collects EC2 and RDS data from your AWS account. |
| Scan Job | A scheduled operation that runs a discovery scan against one or more targets. Each scan job records status, duration, and number of assets discovered. For example, you can run a daily scan job to detect new virtual machines in AWS. |
| Process Job | A background task that processes discovery data after a scan gets completed. Process jobs identify relationships between discovered assets, detect communication patterns, and update related records in CMDB. |
| Agentless Scanning | A method that uses network protocols and credentials to scan devices without installing agents. Suitable for servers, routers, and switches inside a corporate network. |
| Agent-Based Scanning | A method that uses installed agents on endpoint devices to collect detailed configuration and software data. Ideal for end-user compute devices that aren’t always connected to the corporate network, such as laptops and remote workstations. |
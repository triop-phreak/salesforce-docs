---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 439d7e5c4c237b3b056439a0d910eb136a9aebd25690d95aabbf69dc2490a8e7
title: Minimum Hardware Requirements/Recommendations – Resource Monitoring Tool
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server-linux/rmt-min-hardware-req.md
canonical_url: https://help.tableau.com/current/server-linux/en-gb/rmt-min-hardware-req.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f32a454356eaee99618fab62950f8b374b626a92fd5d5dd0b5e2cd0ef920b30f
description: Minimum hardware requirements and recommendations for the Resource Monitoring Tool.
products:
  - Tableau Advanced Management
---
[Skip to main content](#main-content)

# Minimum Hardware Requirements and Recommendations for Tableau Resource Monitoring Tool

Tableau Resource Monitoring Tool handles all of the processing, aggregation, storage and web interface to the monitoring data collected from your Tableau Server installation.

## RMT Server Minimum Hardware Recommendations

For production use, the machine that you install Resource Monitoring Tool on should meet or exceed the hardware recommendations below:

- 8 physical CPU cores (16 vCPUs)
- CPUs must support SSE4.2 and POPCNT instruction sets
- 64GB RAM
- 500 GB Disk Space for RMT Server
- SSD drive or similar for performance

For RMT Server installations that match the minimum hardware specified above, the Resource Monitoring Tool can provide performance reporting for Tableau Server deployments serving up to 10,000 views per hour.

For deployments with more view loads per hour, or very high numbers of background jobs, data delays may occur. In these cases, you may need to upgrade your hardware.  

## Resource Monitoring Tool Agent - Resource Utilisation

The Resource Monitoring Tool Agent monitors the operating system and Tableau Server processes and log files and sends performance metrics and Tableau log data to the Resource Monitoring Tool for near real-time processing. The Agent needs to be installed on every machine that is running Tableau Server.

On Tableau Server installations that match [Minimum Hardware Requirements and Recommendations for Tableau Server](https://help.tableau.com/current/server-linux/en-gb/server_hardware_min.htm#minimum-hardware-requirements-for-installation), here is what to expect:

- We typically see the Agent using 0–5% CPU on average with infrequent spikes above that. Our performance target is an average of 10% CPU usage or less.
- The agent typically uses 200 MB RAM or less with infrequent spikes during periods of heavier Tableau Server activity.
- A minimum of 10 GB free disk space is recommended for the machine where Agent is installed.

## Installing in a Cloud Environment

Resource Monitoring Tool can be installed on a virtual machine in any cloud environment that you may be using for your Tableau Servers. The virtual machine where RMT Server is installed will need to meet the same minimum hardware requirements [described above](#RMT).

## Who can do this

To install Resource Monitoring Tool, you must be all the following:

- Administrator on the machine you are installing Resource Monitoring Tool.
- Tableau Server Administrator.
- Resource Monitoring Tool Administrator.
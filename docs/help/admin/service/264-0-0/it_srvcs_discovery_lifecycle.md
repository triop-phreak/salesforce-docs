---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f0b91a4ecf7cd38291b3de5ecee70599bb5b17796335c7ecae7414492984b4e5
title: Learn the Discovery Lifecycle
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_discovery_lifecycle.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_discovery_lifecycle.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a7753101a33c74c44399aa8a92f444380cafd0cf8617d9713932d6723dfe67fb
description: Learn how discovery scans, identifies, and processes asset data to keep your CMDB accurate and complete. The discovery lifecycle defines the end-to-end flow from detecting assets to updating configuration items in CMDB. Understanding this flow helps you plan scan schedules, troubleshoot data gaps, and maintain visibility across your IT environment.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Learn the Discovery Lifecycle

Learn how discovery scans, identifies, and processes asset data to keep your CMDB accurate and complete. The discovery lifecycle defines the end-to-end flow from detecting assets to updating configuration items in CMDB. Understanding this flow helps you plan scan schedules, troubleshoot data gaps, and maintain visibility across your IT environment.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service that have Discovery enabled.</td></tr></tbody></table>

Discovery starts when a scan job runs against a defined target. The scan job references one or more discovery applications or agents that use stored credentials to connect to endpoints through standard protocols such as WMI, SSH, SNMP, or cloud APIs.

After connecting, discovery detects active assets and collects configuration details such as hostname, operating system, and running processes. Identification rules then match the scanned data with existing configuration items in CMDB to prevent duplicates. New configuration items are created automatically when no match is found.

Process jobs analyze discovered processes and network ports to map dependencies among assets.

When processing is complete, discovery updates CMDB with the latest asset information. Dashboards and reports summarize scan results, coverage, and error trends. By automating each stage, discovery removes manual effort, prevents data drift, and keeps CMDB continuously aligned with your evolving IT environment.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_example.png)

Example Automating Asset Updates Across Hybrid Environments

Your IT operations team manages both on-premises servers and cloud workloads. A discovery application performs agentless scans inside the corporate network, while lightweight agents collect data from remote laptops. Separate targets are configured for AWS and Azure using stored credentials. Daily scan jobs detect new virtual machines, map them to existing CIs, and create new records as needed. Process jobs then map application dependencies and dashboards confirm that CMDB reflects the latest infrastructure state.
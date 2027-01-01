---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8190a3eeee2385f01ebbc5197b6d63c22839102c89ff25daf605777520b2a1f3
title: Discovery Application Installation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_discovery_install_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_discovery_install_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f5df8c1b6a906d4b2ffd6473596eed52cb46a0e4c484155c1f6851e02f260d7e
description: Keep Configuration Management Database (CMDB) current with asset data collected through agentless scans. Install the Discovery Application on a Windows host to identify systems and configurations across your network without installing software on each device. Choose client credentials or a registration token to register the application with Salesforce.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Discovery Application Installation

Keep Configuration Management Database (CMDB) current with asset data collected through agentless scans. Install the Discovery Application on a Windows host to identify systems and configurations across your network without installing software on each device. Choose client credentials or a registration token to register the application with Salesforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service that have Discovery enabled.</td></tr></tbody></table>

The Discovery Application supports these installation methods:

 
| Installation Method | Description |
| --- | --- |
| Client credentials | Use an External Client App client ID and secret to install the application programmatically from the command line. This is the recommended method. |
| Registration token | Copy a registration token from Salesforce and use the token to register the application during installation. This alternative supports the installation wizard and the command line. |

Both methods use the Windows installer downloaded from Salesforce. Before installation, prepare the host and verify network connectivity. For more information on the host requirements and preparation steps, see [Prepare the Discovery Application Host for Agentless Scans](https://help.salesforce.com/s/articleView?id=service.it_srvcs_discovery_prepare_app_host.htm&release=264.0.0&type=5 "Run reliable agentless scans and keep asset data in CMDB current by preparing a Windows host for the Discovery Application. Provide outbound access to Salesforce, protocol-specific access to target systems, and a service account with local administrator access. Verify connectivity so the application can run scan jobs and return results for processing.").

After installation, the application appears on the **Applications** page under **Discovery** in **Administration**. Installed applications are enabled by default and run in the background for agentless scanning.

- **[Install the Discovery Application Using Client Credentials](https://help.salesforce.com/s/articleView?id=service.it_srvcs_discovery_install_app_creds.htm&release=264.0.0&type=5)**  
    Reduce manual setup when deploying the Discovery Application on a Windows host. Use client credentials to automate installation and registration with Salesforce, so you can collect asset data through agentless scans without entering a registration token in the installation wizard.
- **[Install the Discovery Application Using a Registration Token](https://help.salesforce.com/s/articleView?id=service.it_srvcs_discovery_install_app_token.htm&release=264.0.0&type=5)**  
    Keep Configuration Management Database (CMDB) current with asset data from agentless scans. Use a registration token to link the Discovery Application on a Windows host to your Salesforce org during installation. This method provides an alternative to programmatic installation using client credentials.
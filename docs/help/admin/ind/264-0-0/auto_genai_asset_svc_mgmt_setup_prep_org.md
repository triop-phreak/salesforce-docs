---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b781a928e4eeadafe796405c0414f653950ca8f52916e3882cbf685a5419bcf8
title: Prepare Your Org
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_genai_asset_svc_mgmt_setup_prep_org.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_genai_asset_svc_mgmt_setup_prep_org.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f8147159d6794c07a2cc2dc49b6c0623c42427c26fbeaf883dfe9d27f69ac111
description: Before you get started with Agentforce Asset Service Management, configure your org with the required licenses, prepare your data records and set up required features to use this agent.
products:
  - Automotive
release: "264"
---
# Prepare Your Org

Before you get started with Agentforce Asset Service Management, configure your org with the required licenses, prepare your data records and set up required features to use this agent.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Agentforce for Automotive add-on or included in Agentforce 1 Automotive Edition. Requires each user to have the Agentforce for Automotive add-on to access the action.</td></tr></tbody></table>

Make sure your org is provisioned with these licenses.

- AutomotiveFoundationAddOn
- AutomotiveSchedulerAddOn
- LightningSchedulerAddOn
- EinsteinForAutomotiveAddOn
- UniversalCreditMetering
- AgentforceEmployeeAgentAddOn
- GenieDataPlatformStarter
- CdpSegmentsActivationsCard

Make sure these features are enabled.

- Setup> Feature Settings> Automotive Settings> Automotive
- Setup> Feature Settings> Automotive Generative AI
- Setup> Feature Settings> Automotive Generative AI> Automotive Agents
- Setup> Feature Settings> Automotive Settings> Automotive Scheduler

For details about the customer data and Salesforce objects used in the template's actions, see [Agents and Data Usage](https://help.salesforce.com/s/articleView?id=ai.agent_data_usage.htm&type=5&language=en_US).

1. [Enable data cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_provision.htm&type=5&language=en_US) and [ingest external Automotive data into Data Cloud](https://help.salesforce.com/s/articleView?id=ind.auto_data_cloud_ingest_data.htm&type=5&language=en_US).
    
    Configure and enable the Asset object and related data such as Work Type, Product Required, Asset Warranty, Work Order, Quote, and Price Book. Include telemetry and service data on asset records for accurate estimation and summarization.
2. [Enable Quote settings](https://help.salesforce.com/s/articleView?id=sales.quotes_enable.htm&type=5&language=en_US).
3. Set up the Automotive Scheduler to schedule test drives and service appointments. See [Set Up Appointment Scheduling in Automotive Cloud](https://help.salesforce.com/s/articleView?id=ind.auto_configure_scheduler_parent.htm&type=5&language=en_US).
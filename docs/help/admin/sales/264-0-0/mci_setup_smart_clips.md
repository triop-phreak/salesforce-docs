---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d94f7f29a67fa4881d12d7db7cdf2c59b4bc46b2be77e3d68c679fd0f4e6ad07
title: Set Up Smart Clips
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/mci_setup_smart_clips.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.mci_setup_smart_clips.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5ae196087cb1aceb84bbbd54ff3332047c56cbb3db53aca755779844e5955e74
description: Turn on Smart Clips and configure Wall of Love Clips to post customer praise from recorded sales calls to a Slack channel that your team follows.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Set Up Smart Clips

Turn on Smart Clips and configure Wall of Love Clips to post customer praise from recorded sales calls to a Slack channel that your team follows.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Agentforce 1 Sales</strong> editions with Momentum and call recording turned on.</td></tr></tbody></table>

Before you turn on Smart Clips, complete these tasks.

- Turn on Momentum
- Connect a Slack workspace to your Salesforce org

Smart Clips automatically creates Wall of Love Clips when it detects customer praise in recorded sales calls. It then posts them to a configured Slack channel without any manual intervention.

1. From Salesforce Go, search for Smart Clips, and then select **Smart Clips**.
2. Turn on Smart Clips.
3. Next to Wall of Love Clips, click **Manage**.
4. Select the delivery channel for clips.
    1. Select a Slack workspace that’s connected to your org.
    2. Search for and select an existing Slack channel. Or to create a channel, select **New Channel**, enter a channel name, select a channel manager by name or email, and then click **Create Channel**.
5. Click **Next**.
6. Under Select Calls for This Feed, select which calls create clips.
    
    To create clips from every recorded call, select **All Recorded Calls**.
    
    To create clips only from calls that meet specific conditions, select **Specific Calls Only**.
    
    1. From the Object drop-down menu, select **Account** or **Opportunity**.
        
        Opportunity filters support the Amount, Stage, Close Date, and Opportunity Type fields. Account filters support fields such as Annual Revenue, Industry, and Account Type.
    2. Build each condition by selecting a field, an operator, and a value. Use the Create Clips When drop-down menu to choose how your conditions combine. To add more conditions, click **Add Condition**.
7. Click **Save**.
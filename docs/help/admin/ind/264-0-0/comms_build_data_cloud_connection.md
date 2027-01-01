---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5927a23b7219b3cbbbe8f351cd8e0a895e824a2a50e255427bd791fa838b059a
title: Build Your Data 360 Connection
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_build_data_cloud_connection.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_build_data_cloud_connection.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0b6eabfa5b2bee30dd265649eaa533f5f53092c9c464bbdd1cdca883b2b60a80
description: Update the Data 360 Salesforce Connector permission set to give Communications Sales Insights access to your Revenue Cloud data. These permissions let the connector read pricing information, create orders from quotes, and work with the Dynamic Revenue Orchestrator (DRO) features.
products:
  - Communications
release: "264"
---
# Build Your Data 360 Connection

Update the Data 360 Salesforce Connector permission set to give Communications Sales Insights access to your Revenue Cloud data. These permissions let the connector read pricing information, create orders from quotes, and work with the Dynamic Revenue Orchestrator (DRO) features.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> editions with Communications Cloud Advanced and Agentforce for Communications.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d97583e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d97583e69 ">To edit permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d97583e69 ">Manage Profiles and Permission Sets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d97583e69 ">To modify system permissions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d97583e69 ">System Administrator profile</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Permission Sets, and then select **Permission Sets**.
2. Find and select **Data Cloud Salesforce Connector**.
3. Select **System Permissions**.
4. Select **Edit**.
5. Select these permissions:
    
    - Salesforce Pricing: Run Time User
    - Create Orders from Quotes
    - Manage Revenue Cloud
    - System Administrator Access for DRO
6. Save your changes.

The Data Cloud Salesforce Connector permission set now shows all four permissions as enabled. Your connector can access the Revenue Cloud data that Communications Sales Insights needs for analytics.
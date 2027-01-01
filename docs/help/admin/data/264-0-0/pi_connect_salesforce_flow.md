---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2805c71a5d489c50479c19679cf9f7c02e32207c7a233c4e6e6acdb9c4816b0b
title: Connect Flow with Apromore
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/pi_connect_salesforce_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.pi_connect_salesforce_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aad6af545ac114ee266363caf783f318108972a18fb37ca203504400b5acbd6c
description: Turn on data streaming from a flow to create a pipeline and event log in Apromore, with no manual configuration.
products:
  - Data 360
release: "264"
---
# Connect Flow with Apromore

Turn on data streaming from a flow to create a pipeline and event log in Apromore, with no manual configuration.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions of Salesforce supported by <span>Apromore</span>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d11706e58">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11706e58 ">To turn on data streaming for a flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11706e58 "><span>Apromore</span> Admin or <span>Apromore</span> Analyst permission set</td>

          </tr>
        </tbody>
      </table>

Before you begin:

- Enable persistent logging on the target flow version in Flow Builder. See [_Salesforce Help_: Log Flow Data Persistently to Data 360](https://help.salesforce.com/s/articleView?id=platform.automate_flow_data_cloud_logging.htm&type=5&language=en_US).
- Verify that you have the Apromore Admin or Apromore Analyst permission set.

Enable Data Streaming

1. From the App Launcher, open **Automation** and select the **Flows** tab.
2. Locate the flow that you want to analyze.
3. From the **Sharing** dropdown list, select **Manage Data Streaming**.
4. In the Enable Data Streaming dialog, review the data streaming implications:
    
    - **Data destination**: Flow execution data streams directly into Apromore.
    - **Data governance**: After the data streams into Apromore, you can archive it, update retention policies, or delete it only in Apromore.
    - **Data persistence**: Disabling streaming stops new data from streaming. Apromore keeps previously streamed data and doesn't delete it automatically.
    - **Pipeline and log ownership**: You own the streaming pipeline and the process event log in Apromore.
    - **Access and collaboration**: As the owner, only you can view the process data until you share the log in Apromore.
5. Click **Enable Streaming**.

Apromore creates the event log after the first data arrives. The pipeline runs hourly, on the hour (for example, at 1:00, 2:00, and 3:00), to upload new execution data.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/images/icon_important.png)

Important If the pipeline can't start when you first turn on streaming, Apromore doesn't create the event log. Flow shows the error in the flow's ingestion status. Resolve the error in Flow, and then turn on streaming again.
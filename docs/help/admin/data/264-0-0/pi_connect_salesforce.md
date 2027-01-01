---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 00af14e459fa5590a37c40ba03944bcc32aea0fbbcaa6894370588fb120021b7
title: Connect Salesforce Sources
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/pi_connect_salesforce.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.pi_connect_salesforce.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 143e6af72b781adf7eeb290ca946d7cc5ca8af58b90691b9c8aaa9a823ef8d5c
description: Build an event log from your Salesforce data without defining complex and technical pipelines. The pipeline wizard composes a process event log directly from Salesforce Clouds, Salesforce Flow, or Regrello.
products:
  - Data 360
release: "264"
---
# Connect Salesforce Sources

Build an event log from your Salesforce data without defining complex and technical pipelines. The pipeline wizard composes a process event log directly from Salesforce Clouds, Salesforce Flow, or Regrello.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions of Salesforce supported by <span>Apromore</span>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d18196e54">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18196e54 ">To connect a Salesforce dataset:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18196e54 ">Create data pipelines permission</td>

        </tr>
      </tbody>
    </table>

## Pipeline Types

The wizard supports different pipeline types. A type appears only if you've connected that product or cloud to your org.

Salesforce Clouds

Compose an event log from the field history of a Salesforce object and its related objects, such as a Service Cloud or Financial Services Cloud process. You select the objects and fields to track. Make sure at least one field is an activity. See [Connect Salesforce Clouds](https://help.salesforce.com/s/articleView?id=data.pi_connect_salesforce_clouds.htm&release=264.0.0&type=5 "Build an event log from the field history of a Salesforce object and its related objects.").

Salesforce Flow

Capture the execution footprint of an orchestrated Flow process. The wizard maps the data automatically because the data structure is known in advance. See Connect Flow.

Regrello

Map workflow execution data from Regrello. The wizard maps the data automatically. See [Connect Regrello with Apromore](https://help.salesforce.com/s/articleView?id=data.pi_connect_agentforce_operations.htm&release=264.0.0&type=5 "Analyze processes that run in Regrello directly in Apromore without writing code or manually exporting data.").

- **[Connect Salesforce Clouds](https://help.salesforce.com/s/articleView?id=data.pi_connect_salesforce_clouds.htm&release=264.0.0&type=5)**  
    Build an event log from the field history of a Salesforce object and its related objects.
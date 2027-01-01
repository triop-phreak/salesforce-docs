---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f7a9d1006763c0dbb268c4bb1f21b0cb91e5e1d33ce81198b549f2deed0a05e1
title: Set Up Agentforce for Asset Service Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/aslm_agentforce_asset_service_management_prerequisites.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.aslm_agentforce_asset_service_management_prerequisites.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 97e0ca886683ed555dd685e95b30c289dbe23be314ff08b3e203319059479e7c
description: Set up and configure features to use agentforce for Asset Service Management. Before creating an agent using this template, you must set up Data Cloud.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Set Up Agentforce for Asset Service Management

Set up and configure features to use agentforce for Asset Service Management. Before creating an agent using this template, you must set up Data Cloud.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Communications Cloud, Energy and Utilities Cloud, Manufacturing Cloud, Service Cloud, and Media Cloud. <a href="https://help.salesforce.com/s/articleView?id=xcloud.aslm_editions.htm&amp;language=en_US&amp;type=5" target="_blank">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d34407e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d34407e62 ">To setup and use Asset Service Management Agent:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34407e62 ">
              <p style="margin-bottom:0;">Agentforce Default Admin, Access Agentforce Default Agent, Prompt Template
                Manager and User, Criteria-Based Search and Filter, Genie Data Platform Starter,
                Cdp Segments Activations Card, Industries Customer Engagement, AND Data Pipelines
                Add On user </p>
            </td>

          </tr>
        </tbody>
      </table>

Before you begin, [set up Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&type=5&language=en_US),[enable Agentforce](https://help.salesforce.com/s/articleView?id=ai.agent_setup_enable.htm&language=en_US&type=5), and configure cloud specific Einstein and Generative AI settings.

1. Set up Agentforce in the your cloud. See the cloud specific documentation for details.
2. Enable the required permissions and common features for the asset service management agent topics and actions.
3. [Enable Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_provision.htm&type=5&language=en_US) and ingest external into Data cloud if required.
4. Configure and enable the Asset object and related data such as Work Type, Product Required, Asset Warranty, Work Order, Quote, and Price Book. Include telemetry and service data on asset records for accurate estimation and summarization.
5. [Enable Quote settings](https://help.salesforce.com/s/articleView?id=ind.configure_transaction_management_settings.htm&type=5&language=en_US) in the org to use the Asset Service Estimation and Asset Service Work Order Management topics.
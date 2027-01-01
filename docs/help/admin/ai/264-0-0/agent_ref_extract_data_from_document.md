---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7ecf0abfac2a40e02252e1206695ddf2f7ecd282dc87055746a0bf1be603dbc6
title: "MuleSoft for Flow: IDP | Extract Data from Document"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_ref_extract_data_from_document.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_ref_extract_data_from_document.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8a0aeaf5eddceed1ed47c50f269c8a136623bde7162c815954315334c992032c
description: Extracts structured data from digital and scanned documents using AI-powered analysis based on a document processing configuration.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# MuleSoft for Flow: IDP | Extract Data from Document

Extracts structured data from digital and scanned documents using AI-powered analysis based on a document processing configuration.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Foundations and the MuleSoft for Flow: IDP add-on or <strong>Agentforce 1 Editions</strong>. Requires each user to have the MuleSoft for Flow: IDP add-on to access the action.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d55775e73">User Permissions Needed</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d55775e76">&nbsp;</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d55775e73 d55775e76 ">See <a href="https://help.salesforce.com/s/articleView?id=ai.agent_actions_common_perms.htm&amp;type=5&amp;language=en_US" target="_blank">Common User Access for Standard Agent
              Actions</a>.</td>

        </tr>
      </tbody>
    </table>

## Action Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">API Name</td><td class="slds-cell-wrap" style="vertical-align:top;">extractDataFromDocument</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Standard Action</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action</td><td class="slds-cell-wrap" style="vertical-align:top;">Extract Data from Document</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Does this action execute one or more prompt templates?</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Required Setup</td><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.automate_flow_ref_elements_actions_extract_data_from_document.htm&amp;language=en_US" target="_blank">Set Up and Use Extract Data from Document in Flow</a></td></tr></tbody></table>

## Guidelines and Considerations

- This action requires the MuleSoft for Flow: IDP add-on license.
- Use a document processing configuration to define the extraction rules for your document type. See [Set Up and Use Extract Data from Document in Flow](https://help.salesforce.com/s/articleView?id=platform.automate_flow_ref_elements_actions_extract_data_from_document.htm&language=en_US).
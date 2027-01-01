---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4fb1b7ca2a7e8485e92f2be031243abb153fb41b852a29cf8255bad3e533f391
title: Turn On Multimodal Single Document Contract Extraction
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_singleext_multimodal_enable.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_singleext_multimodal_enable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8e30283a0609578a0e1d523669a3b6da19227be8ff374682dfd9bee409a43069
description: Use multimodal extraction to extract contract details and draft clauses.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Turn On Multimodal Single Document Contract Extraction

Use multimodal extraction to extract contract details and draft clauses.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d56395e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d56395e74 ">To configure multimodal extraction:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d56395e74 ">
              <p>CLM Admin User</p>
              <p>AND</p>
              <p>Contracts AI User</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Prompt Template
                Manager</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you begin:

- Document AI requires these settings are enabled: [Salesforce Contracts](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_turn_on_salesforce_contracts.htm&type=5&language=en_US), [Data Cloud](https://help.salesforce.com/s/articleView?id=xcloud.base_setup_data_cloud.htm&type=5&language=en_US), [Agentforce Agents](https://help.salesforce.com/s/articleView?id=service.service_agent_overview.htm&type=5&language=en_US), [Context Service for Salesforce Contracts](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_turn_on_context_service_for_salesforce_contracts.htm&type=5&language=en_US).
- Make sure that Einstein Foundations license is provisioned.

1. Enable Einstein Generative AI.
    1. From Setup, in the Quick Find box, enter Einstein Setup, and then select **Einstein Setup**.
        
        If you can’t find Einstein Setup, make sure that your org meets the prerequisites for the generative AI features that you plan to use. For more information, contact your Salesforce account executive.
    2. Turn on Einstein.
2. Enable Document Extraction.
    1. From Setup, in the Quick Find box, enter Contracts AI, and then select **Contract Extraction**.
    2. Turn on Contract Document Extraction.
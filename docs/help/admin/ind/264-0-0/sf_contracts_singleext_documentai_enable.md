---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 33d051619767868a590f6bade1fb848e730fb2735945f656763759b33244dafc
title: Turn On Document AI for Single Document Contract Extraction
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_singleext_documentai_enable.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_singleext_documentai_enable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7aabace4c3dd0132c38cf0839014892085f54652385db4e70a39379d6cbcba4c
description: Enable Document AI as the preferred extraction method for contract documents. When enabled, Document AI runs automatically and falls back to other configured methods when limits or conditions aren’t met.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Turn On Document AI for Single Document Contract Extraction

Enable Document AI as the preferred extraction method for contract documents. When enabled, Document AI runs automatically and falls back to other configured methods when limits or conditions aren’t met.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d29162e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d29162e74 ">To turn on Document AI:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d29162e74 ">
              <p>CLM Admin User</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Contracts AI User</p>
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
2. Enable Document Extraction with Document AI.
    1. From Setup, in the Quick Find box, enter Contracts AI, and then select **Contract Extraction**.
    2. Turn on Contract Document Extraction.
    3. Turn on Document Extraction by Using Document AI.
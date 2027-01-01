---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 536abda35fa2097c5da67a834f4f004e0593ba294f82f9f42e255866e49ce80e
title: Turn On Document Playbook Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_docplaybook_turn_on.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_docplaybook_turn_on.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a9dcc94fa22e6bf9da1080708f393beeb104985a778ec1ceda900426313ca4c3
description: When you turn on Document Playbook, playbook content is stored and indexed in Data 360 (formerly Data Cloud), so risk analysis can retrieve the most relevant guidance for the record type of the contract under review. Document Playbook requires a Data 360 license.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Turn On Document Playbook Management

When you turn on Document Playbook, playbook content is stored and indexed in Data 360 (formerly Data Cloud), so risk analysis can retrieve the most relevant guidance for the record type of the contract under review. Document Playbook requires a Data 360 license.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Performance</strong> editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d30806e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d30806e69 ">To turn on Document Playbook:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d30806e69 ">CLM Admin User</td>

          </tr>
        </tbody>
      </table>

Complete these prerequisites before you set up Document Playbook.

- Set up Salesforce Contracts: Turn on Salesforce Contracts and make sure that your org has the required Contracts AI or Document Playbook licenses. See [Enable Salesforce Contracts](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_turn_on_salesforce_contracts.htm&type=5&language=en_US).
- Set up Data 360 (Data Cloud): Turn on Data 360 to ingest and index Document Playbook content. Make sure that the required Data 360 licenses are provisioned before you continue. See [Turn On Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_provision.htm&type=5&language=en_US). A Data 360 license is required to turn on Document Playbook.
- Assign the required permissions: Assign permissions based on the user persona. See [Assign Document Playbook Licenses and Permission Sets](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_docplaybook_assign_perms.htm&release=264.0.0&type=5 "Assign the permission set license and permission sets that match each user persona. Designers create and manage playbooks. Contract authors consult playbook guidance during risk analysis.").
- Set up Einstein Generative AI: Turn on Einstein Generative AI to support natural language search. See [Set Up Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&type=5&language=en_US).

1. From Setup, in the Quick Find box, enter Document Playbook, and then select **Document Playbook Settings**.
    
    If the setting is unavailable, your org isn't licensed for Data 360, which is required.
2. Turn on Document Playbook Management.
    
    Salesforce creates or reactivates the Document Playbook integration user and assigns the Data Cloud User permission set to that user if the permission set is available. The Document Playbooks, Document Playbook Versions, and Document Playbook Assignments objects become available in the App Launcher to users with Document Playbook Designer access.

You can now ingest playbook content into Data 360. See [Deploy the Document Playbook Data Kit](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_docplaybook_deploy_datakit.htm&release=264.0.0&type=5 "Use the Document Playbook Data Kit to create the data streams and hybrid search index that ingest and index playbook content in Data 360. The data kit is a single deployable bundle and is the recommended setup path.").
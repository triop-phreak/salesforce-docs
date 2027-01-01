---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 44ee4d3140e14988a6e2789a3f7d5f3f5cec9765a4511c770e701c255acb8afe
title: Set Up Contract Risk Analysis
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_riskanalysis_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_riskanalysis_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 04622878b8be88f5cbe9f705a3ffd811e0f303c76c7975baa766a064debcd577
description: Contract Risk Analysis compares each modified clause in a contract against your approved playbook. After a reviewer makes changes to a version of the contract, the author runs the analysis using the Microsoft 365 Word add-in. A generative AI model scores each modified clause, explains the risk, and recommends the mitigation content to add to the contract.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Set Up Contract Risk Analysis

Contract Risk Analysis compares each modified clause in a contract against your approved playbook. After a reviewer makes changes to a version of the contract, the author runs the analysis using the Microsoft 365 Word add-in. A generative AI model scores each modified clause, explains the risk, and recommends the mitigation content to add to the contract.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Performance</strong> editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d27252e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d27252e69 ">To set up contract risk analysis:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d27252e69 ">CLM Admin User</td>

          </tr>
        </tbody>
      </table>

Contract authors run risk analysis after internal or external review, on the updated version returned with reviewer or counterparty edits. See [How Contract Risk Analysis Works](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_riskanalysis_how.htm&release=264.0.0&type=5 "Contract Risk Analysis compares each modified clause in a contract against your approved playbook. After a reviewer makes changes to a version of the contract, the author runs the analysis using the Microsoft 365 Word add-in. A generative AI model scores each modified clause, explains the risk, and recommends the mitigation content to add to the contract.") for the end-to-end flow.

Before you begin, confirm that these prerequisites are in place.

- Salesforce Contracts is turned on and contract authors can create Contract Document Version (CDV) records. See [Enable Salesforce Contracts](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_turn_on_salesforce_contracts.htm&language=en_US&type=5).
- The Contracts AI add-on is provisioned for your org.
- A grounding playbook has an approved Active version. A playbook assignment exists for each contract object and record type combination that contract authors work with. See [How Document Playbook Works](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_docplaybook_work_with.htm&release=264.0.0&type=5 "A document playbook captures the guidelines, acceptable clause language, and fallback positions that legal and contract teams follow during contract negotiations. When a contract author runs a risk analysis on a contract in the Microsoft 365 Word add-in, Salesforce compares the contract against the active playbook and highlights deviations, escalation paths, and nonstandard language. Use document playbooks to manage versioned negotiation guidelines that Contract Risk Analysis uses to evaluate contract changes against your organization's standards.").
- The Salesforce Contracts Connector for Word is installed for contract authors in Microsoft Word (Microsoft 365). See [Set Up Microsoft 365 and Azure Integration Using Guided Setup](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_set_up_microsoft_365_and_azure_integration_using_guided_setup.htm&type=5&language=en_US).
- Data 360 is provisioned for playbook indexing and hybrid (vector plus keyword) search over section-aware chunks.
- Data 360 is turned on. See [Turn On Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_provision.htm&language=en_US&type=5).

1. Turn on Einstein.
    1. From Setup, in the Quick Find box, enter Einstein Setup, and then select **Einstein Setup**.
    2. Turn on Einstein.
2. Turn on Contract Risk Analysis.
    1. From Setup, in the Quick Find box, enter Contracts AI, and then select **Risk Analysis**.
    2. Turn on Contract Risk Analysis.
3. Assign the permission sets to each contract author who runs risk analysis on the contract document.
    1. From Setup, in the Quick Find box, enter Permission Sets, and then select **Permission Sets**.
    2. Select these permission sets.
        
         
        | Permission Set | Grants access to |
        | --- | --- |
        | Contracts AI User | Contract Risk Analysis runtime, including the Risk Analysis panel and the Run Risk Analysis action. |
        | Playbook User | Applying the assigned document playbooks used to score clauses and recommend content. |
        | Prompt Template User | The prompt templates that generate risk explanations and playbook recommendations. |
        | CLM Runtime User | Contract Document Version lifecycle actions. |
        | Microsoft 365 User | The Microsoft 365 Word add-in and the ability to open a contract document version (CDV) from Microsoft 365 Word. |
    3. Select **Manage Assignments** > **Add Assignments**.
    4. Select the contract author users, and then click **Assign**.
4. Confirm that you have an assigned playbook.
    1. Open the grounding document playbook record for the contract object and record type that your contract authors work with, and confirm that there’s a playbook.
        
        Without an assignment, risk analysis has no playbook to score against.
    2. Make sure that the playbook has only one Active version and that it’s indexed.
5. Test the setup.
    1. Check in an updated contract document version with a status of either InReview or InExternalReview.
    2. In the Microsoft 365 Word add-in, open the contract document.
    3. Open the editor's side panel, and check that the Risk Analysis icon appears and that Run Risk Analysis is available.
        
        Run Risk Analysis appears only when the user is the contract author for the contract document version (CDV), the CDV status is InReview or InExternalReview, and the user has the permission sets listed in step 3.
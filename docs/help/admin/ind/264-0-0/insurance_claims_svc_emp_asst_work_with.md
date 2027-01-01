---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c634ba6277bc80d1c6ae52b4ac897f0a2fd8b8f53a335ef1e900289a7c4000cf
title: Start a Claim for a Client
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_claims_svc_emp_asst_work_with.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_claims_svc_emp_asst_work_with.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 379771ac024ccb35d4a8d8e023e382046aacb53640093b23d6c1c7fae476f5de
description: When a client reports a loss or incident, use the Claims Service Employee Assistance agent to capture the required first-notice-of-loss (FNOL) details. The agent asks intake questions that are specific to the policy's business line and guides you through each step of the FNOL process. When you complete the intake and file a claim, claims adjusters have all the information that they require to start processing the claim.
products:
  - Financial Services
release: "264"
---
# Start a Claim for a Client

When a client reports a loss or incident, use the Claims Service Employee Assistance agent to capture the required first-notice-of-loss (FNOL) details. The agent asks intake questions that are specific to the policy's business line and guides you through each step of the FNOL process. When you complete the intake and file a claim, claims adjusters have all the information that they require to start processing the claim.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <span>Financial Services Cloud</span> and Agentforce for Financial Services add-on, or included in Agentforce 1 Financial Services Edition.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d62025e75">Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d62025e75 ">To interact with the Claims Service Employee Assistance agent:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d62025e75 ">
              <p>FSC Insurance permission set</p>
              <p>AND</p>
              <p>Prompt Template User permission
                set</p>
              <p>AND</p>
              <p>Run Flows permission</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Access to the Claims Service
                Employee Assistance agent</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Click the Agentforce icon to open the Agentforce panel.
2. In the panel, select the Claims Service Employee Assistance agent from the dropdown menu.
3. Tell the agent that you want to file a claim.
    
    If you're on the client's Account record page, the agent automatically identifies the account and gets the client's policies and claims. On any other page, the agent asks for the client's name, lists accounts with a matching name, and asks you to select an account. After you select the account, the agent gets the client's policies and claims.
    
    Next, the agent asks which policy you want to file the claim against.
4. Tell the agent which policy to file against.
    
    For example, say: "Start a claim for the policy: Auto Insurance." The agent fetches full policy details, including participants, assets, and coverages, and asks you to confirm.
5. Confirm that you want to file a claim against this policy.
    
    Based on the policy type, the agent prompts you for the details and supporting documents to gather from the client.
6. Answer each intake question as the agent presents it, gathering details from the client.
    
    Example:
    
     
    | Agent Question | Your Response |
    | --- | --- |
    | When did the incident occur? | January 15, 2026 |
    | Where did it happen? | Highway 101 near exit 42 |
    | Describe the damage. | Front bumper and headlight damaged in a collision |
    
    If the FNOL intake process requires supporting documents, the agent asks whether the client provided them and offers to draft an email requesting the documents.
7. **Optional:** To request supporting documents, ask the agent to draft the email.
    
    The agent opens the email composer with a pre-populated request for supporting documents. Review the draft, make edits if needed, and send it to the client. Also, tell the agent that you've sent the email. The agent asks any pending intake questions, and shows you a preview of the claim.
8. Review the details and suggest necessary changes. When you're ready, ask the agent to create the claim.
9. When the agent asks about participants, provide details for each person involved. For example: "Add Jane Doe as a witness."
    
    Say "No more participants" when you're finished.
10. When the agent asks about items, provide details for each damaged asset. For example: "Front bumper — Damaged Property."
    
    Say "No more items" when you're finished.
11. **Optional:** To send the client a claim confirmation, say "Draft summary email."
    
    The agent drafts the email and opens the email composer. Review the email, make edits if needed, and send the email.

To file another claim, close this session and start a new one.
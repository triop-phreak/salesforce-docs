---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b58ae5b06cf76bf072a8cbbe145db7ee9b825277104d1574228676d05c74c40b
title: Analyze Contract Risks After a Review
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_riskanalysis_analyze.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_riskanalysis_analyze.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eea95183f70dcaf70be38940e236c4ab7a97a3e9aff266503fa0d0d18ed8ec63
description: After an internal or external reviewer adds changes to a contract document version, run a risk analysis to see how the modified clauses deviate from your approved playbook. Review the severity, and apply the recommended mitigation content.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Analyze Contract Risks After a Review

After an internal or external reviewer adds changes to a contract document version, run a risk analysis to see how the modified clauses deviate from your approved playbook. Review the severity, and apply the recommended mitigation content.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Performance</strong> editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d11696e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11696e69 ">To open a contract document version in Microsoft 365 Word:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11696e69 ">Microsoft 365 Word User</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11696e69 ">To run the contract risk analysis:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11696e69 ">
              <p>Microsoft 365 Word User </p>
              <p>AND</p>
              <p> Contracts AI User </p>
              <p>AND</p>
              <p> Document Playbook User
              </p>
              <p style="margin-bottom:0;">AND</p>
              <p style="margin-bottom:0;"> Prompt Template User</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11696e69 ">To check in the updated contract document version:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11696e69 ">CLM Runtime User</td>

          </tr>
        </tbody>
      </table>

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/images/icon_tip.png)

Tip Risk analysis evaluates only the clauses with tracked changes. If you accept a change before running the analysis, it’s no longer detected as a modification.

Contract Risk Analysis tracks your progress in two ways as you work through flagged clauses: through mitigation status and through reruns. As you resolve clauses, your risk view narrows to what's still outstanding rather than what you've already addressed. Each new contract document version that you check in supports a fresh, separate run. You can track how the risk profile changes across runs within the same version.

Before you begin:

- You're the contract author for the Contract Document Version (CDV) and hold the required permission sets.
- An internal or external review cycle is in place. Risk analysis runs on the returned, checked-in version, not on a per-review draft. See [Contract Review in Microsoft 365](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_contract_review.htm&type=5&language=en_US). The returned, updated version is checked in with status InReview or InExternalReview.
- A playbook assignment exists for the contract's object and record type combination, and its Active version is fully indexed into Data 360.

1. In the Microsoft 365 Word add-in, open the reviewed contract document.
    
    Before you run risk analysis, press Ctrl+S to save the document and make sure your latest edits sync to the checked-in version. If your changes were made recently, wait 15–30 seconds for the sync to complete before starting the run. Otherwise, recent edits can be left out of the analysis.
2. Click the Risk Analysis icon.
3. In the Risk Analysis panel, click **Run Risk Analysis**.
    
    You can't start a new risk analysis while another analysis is in progress on the same contract document version. Wait for the current analysis to finish.
4. In the panel header, click the refresh icon to check status and view results.
    
    When the run completes, the panel populates with the results.
5. In the results view, review Contract Risk Rating.
    
    The rating summarizes the highest-severity clauses in the run and shows one of these values: Critical, High, Medium, or Low.
6. To review the flagged clauses.
    1. From the Clauses tab, use the severity filter to narrow the modified clauses list.
    2. Select a severity value to show only clauses at that severity.
    3. Click a flagged clause to see details.
        
        The clause details expand and show:
        
         
        | Section | Description |
        | --- | --- |
        | Content Changes | Side-by-side table with Previous Content, Current Content, and Risk Impact. A short explanation of the legal or business risk that the change introduces. |
        | Recommended Mitigation | AI-drafted text for the flagged content to mitigate identified risks in this contract document version. Each flagged clause has a mitigation review status (Flagged, Mitigated, or Undo) that updates as the author reviews and acts on it. |
        | Suggested Changes | Standard content from your document playbook that mitigates the identified risk. |
        | Playbook Recommendation | The recommended content from your playbook. |
7. Click a clause to review the recommended mitigation and the suggested changes.
8. To copy the recommended content into the contract document, click the copy icon.
    
    Copying doesn't change the clause or its status. You still apply the change yourself.
9. Paste the copied content into the contract document and edit it as needed.
10. To change the clause’s risk status to reviewed, click **Mark as Reviewed**.
    
    Reviewed clauses are excluded from future runs unless you edit that clause content again. To revisit a reviewed clause, click **Undo**. The status changes back to Flagged. You can also click **View Summary** for a rolled-up view of risk findings across the whole document.
11. Run additional analyses as you revise.
    
    1. Make changes to the document and check in a new contract document version.
    2. Click **Run Again** to start a new risk run on the latest version.
        
        Prior runs remain available from the Run dropdown (Run 1, Run 2, and so on) with the run date shown next to the selected run.
    
    If the Active version of the assigned playbook changes after your last risk analysis, click **Run Again** to rerun with the updated playbook version.
12. Use the runs dropdown to compare results across revisions of the same contract.
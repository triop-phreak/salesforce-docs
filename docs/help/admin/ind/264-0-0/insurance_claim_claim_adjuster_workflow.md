---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 093f508e709e7c7546b37a362bc27586f2168dd0bcc47ff494db59bf50f2cc6b
title: Open Coverages on a Claim
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_claim_claim_adjuster_workflow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_claim_claim_adjuster_workflow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 751a489f277bd33f0f57b623fa56f6435bf4a46d4c0eecfe470ae87050fe91e3
description: Coverages are the financial building blocks of a claim. Claim coverages are opened systematically through product rules that run at the end of the FNOL flow . Claim coverages can also be opened by claim adjusters on existing claims. The Verify Policy Coverage API validates coverage applicability and loss date to ensure compliance and accurate financial management of the claim. After a claim coverage is opened, claims adjusters can actively track losses, payments, and expenses associated with that specific coverage. This enables them to manage the financial aspects of the claim efficiently and ensure accurate record keeping.
products:
  - Insurance
release: "264"
---
# Open Coverages on a Claim

Coverages are the financial building blocks of a claim. Claim coverages are opened systematically through product rules that run at the end of the FNOL flow . Claim coverages can also be opened by claim adjusters on existing claims. The Verify Policy Coverage API validates coverage applicability and loss date to ensure compliance and accurate financial management of the claim. After a claim coverage is opened, claims adjusters can actively track losses, payments, and expenses associated with that specific coverage. This enables them to manage the financial aspects of the claim efficiently and ensure accurate record keeping.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.insurance_claim_perm_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Claims Management features. Review the supported edition and permission sets for Claims Management.">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d412002e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d412002e62 "><a href="https://help.salesforce.com/s/articleView?id=ind.insurance_claim_perm_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Claims Management features. Review the supported edition and permission sets for Claims Management.">View user permissions.</a></td>

          </tr>
        </tbody>
      </table>

The process of opening a claim coverage includes selecting the policy coverage to use to cover the loss. The Coverage field on the Open Coverage interface shows the list of policy coverage records that exist for the insured item. For example, an Audi vehicle has Collision coverage on an auto policy. If the Audi is damaged in a car accident, the claims adjuster opens a claim coverage on the policy's Collision coverage.

1. From the App Launcher, find and select **Claims**.
2. Select a claim from the list view.
3. Navigate to the Claim Financials tab.
4. Click **Open Coverage**.
5. Enter the coverage details:
    
    | field | description |
    | --- | --- |
    | Claimant | The claim participant associated with this claim coverage. |
    | Involved Item | The claim item associated with the claim coverage. |
    | Insured Item | The item that's insured for this claim coverage. |
    | Coverage | A policy coverage that’s associated with the insured item. |
    | Loss Reserve | The total loss reserve amount to be set for this claim coverage. |
    | Expense Reserve | The total expense reserve amount to be set for this claim coverage. |
6. Save your changes.
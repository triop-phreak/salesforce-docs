---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c9c8eaa4f68f6bb2710ee98b8671c90902652eba1c6eb9fe8ab268ec92836964
title: Advanced Approvals Troubleshooting and FAQ for Salesforce Contracts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_aa_faq.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_aa_faq.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5afee77ec89aa32006746b156f349c498b9df88b1dc3f5dc526f40fc732405e0
description: Review common challenges related to setup, visibility, and contract lifecycle behavior in advanced approvals. Also, review the specific persona-based permissions and configuration requirements needed to ensure correct contract status updates during recall or cancel actions.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Advanced Approvals Troubleshooting and FAQ for Salesforce Contracts

Review common challenges related to setup, visibility, and contract lifecycle behavior in advanced approvals. Also, review the specific persona-based permissions and configuration requirements needed to ensure correct contract status updates during recall or cancel actions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Edition</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:25%">
        <col style="width:25%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27783e72">Category</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27783e75">Issue</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27783e78">Solution</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d27783e72 ">Setup</td>

          <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d27783e75 ">Why are contracts still using the basic approvals after I created an advanced approval
            flow?</td>

          <td data-label="Solution" class="slds-cell-wrap" style="vertical-align:top;" headers="d27783e78 ">Make sure that the Flow API name is correctly linked to the specific contract type
            within the Contract Type Config. If this setting is missing, the system defaults to basic
            platform behavior.</td>

        </tr>
        <tr class="">
          <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d27783e72 ">Visibility</td>

          <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d27783e75 ">The Submit for Approval button is missing.</td>

          <td data-label="Solution" class="slds-cell-wrap" style="vertical-align:top;" headers="d27783e78 ">Confirm that you have Run Flow access and Advanced Approval platform licenses are
            active.</td>

        </tr>
        <tr class="">
          <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d27783e72 ">Flow Actions</td>

          <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d27783e75 ">Why didn’t the contract status return to the draft after a recall?</td>

          <td data-label="Solution" class="slds-cell-wrap" style="vertical-align:top;" headers="d27783e78 ">
            <p style="margin-bottom:0;">Define a Recall Path in the Flow that specifically updates the contract record status to
              draft.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d27783e72 ">Visibility</td>

          <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d27783e75 ">Why can’t I see the cancel button on the contract page?</td>

          <td data-label="Solution" class="slds-cell-wrap" style="vertical-align:top;" headers="d27783e78 ">By design, Advanced Approval action buttons such as cancel and override are hidden on
            the Contract record page. They’re only accessible from the Approval Work Item record.</td>

        </tr>
        <tr class="">
          <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d27783e72 ">Smart Approvals</td>

          <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d27783e75 ">Why did a step skip when I wanted a manual rereview?</td>

          <td data-label="Solution" class="slds-cell-wrap" style="vertical-align:top;" headers="d27783e78 ">Smart Approvals skip steps if configured conditions are met. To force a review, specify
            condition numbers to skip in the Smart Approval settings or turn it off for that
            step.</td>

        </tr>
        <tr class="">
          <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d27783e72 ">Email</td>

          <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d27783e75 ">I replied to the approval email, but the status didn’t update.</td>

          <td data-label="Solution" class="slds-cell-wrap" style="vertical-align:top;" headers="d27783e78 ">Place the keyword Approved or Reject in the first line of the email response for
            processing.</td>

        </tr>
        <tr class="">
          <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d27783e72 ">Email</td>

          <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d27783e75 ">Why are the approval emails generic and missing contract data?</td>

          <td data-label="Solution" class="slds-cell-wrap" style="vertical-align:top;" headers="d27783e78 ">Use text templates in the Flow to define dynamic content, mapping fields like Contract
            ID and Total Price into the message.</td>

        </tr>
        <tr class="">
          <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d27783e72 ">Permissions</td>

          <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d27783e75 ">Can an approval designer also reject a request?</td>

          <td data-label="Solution" class="slds-cell-wrap" style="vertical-align:top;" headers="d27783e78 ">Yes. Consolidate designer and admin roles under the CLM Admin profile in this
            integration. Grant full administrative control to users with this profile.</td>

        </tr>
      </tbody>
    </table>
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7e69f20c10994bb8b21b492671ec92b021031743ee758a0172a151eaccde10c0
title: Add the Appraisal Management Flexcards to Record Pages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_tam_setup_add_flexcards.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_tam_setup_add_flexcards.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e696ee02dc5c4dcb21477938509e13591c30837710a8580c40928a65ec386f37
description: Add a Flexcard to help sales reps quickly launch an appraisal from the Lead, Opportunity, Financial Account, Case, and Account pages. Add a Flexcard on the Appraisal record page that helps sales reps add granular details about an appraisal item.
products:
  - Automotive
release: "264"
---
# Add the Appraisal Management Flexcards to Record Pages

Add a Flexcard to help sales reps quickly launch an appraisal from the Lead, Opportunity, Financial Account, Case, and Account pages. Add a Flexcard on the Appraisal record page that helps sales reps add granular details about an appraisal item.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d60591e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d60591e71 ">To modify a page layout:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d60591e71 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. Add a flexcard to create appraisal records.
    1. In Setup, go to **Object Manager**.
    2. In the Quick Find box, enter Lead, and select it.
        
        You can also set up this flexcard for the Opportunity, Account, Financial Account, and Case record pages.
    3. Click **Lightning Record Pages**, and then select **Lead Record Page**.
    4. Click **Edit**.
    5. Drag the Flexcard component to the record page.
    6. Select **AppraisalManagementCreateAppraisalCard** as the Flexcard.
    7. Save your changes.
    8. Click **Activation**.
2. Add a flexcard to create appraisal item records.
    1. In Setup, go to **Object Manager**.
    2. In the Quick Find box, enter Appraisal, and select it.
    3. Click **Lightning Record Pages**, and then select **Appraisal Record Page**.
    4. Click **Edit**.
    5. Drag the Flexcard component to the record page.
    6. Select **AppraisalManagementCreateItemAndRelatedRecordsCard** as the Flexcard.
    7. Save your changes.
    8. Click **Activation**.
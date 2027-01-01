---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9dc798ca16d9af0b79d1f61b4601478de369b06b69443872e8b568173c86371c
title: Verify the DigitalLendingIsSTPApplication OmniScript
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_applicant_eligibility_review_omniscript.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_applicant_eligibility_review_omniscript.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 95dfede1d6907e2b70ef8bfc225ca38378b722b5f6a6aa4837316e91bc86937c
description: Speed up the loan application process by automatically approving a loan based on an applicant’s credit score. The DigitalLendingIsSTPApplication OmniScript shows the applicant a confirm offer page or a submitted offer page based on the result of the IsSTPApplication decision matrix.
products:
  - Financial Services
release: "264"
---
# Verify the DigitalLendingIsSTPApplication OmniScript

Speed up the loan application process by automatically approving a loan based on an applicant’s credit score. The DigitalLendingIsSTPApplication OmniScript shows the applicant a confirm offer page or a submitted offer page based on the result of the IsSTPApplication decision matrix.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d153794e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d153794e69 ">To set up Digital Origination for Lending:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d153794e69 ">
              <p style="margin-bottom:0;" dir="ltr">Digital Lending permission set</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d153794e69 ">To configure business rules engine:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d153794e69 ">
              <p>Rule Engine Designer permission
                set</p>
              <p>AND</p>
              <p>Product Catalog Management Designer permission
                set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">OmniStudio Admin</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d153794e69 ">To run business rules engine:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d153794e69 ">
              <p>Product Catalog Management Viewer
                permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">OmniStudio User permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

The decision matrix action element calls a decision matrix with specified inputs and returns the result to an OmniScript. The DigitalLendingIsSTPApplication OmniScript is preconfigured with the IsSTPApplication decision matrix action element. To show applicants a confirm offer page or a submitted offer page, the decision matrix that you created in Approve or Reject a Loan Automatically topic must have the same name as the decision matrix action element in DigitalLendingIsSTPApplication OmniScript.

1. From the App Launcher, find and select **OmniStudio**, and then select **OmniScript**.
2. Click the **DigitalLendingIsSTPApplication** OmniScript.
3. Confirm that the IsSTPApplication decision matrix action element is included in the OmniScript.

#### See Also

- [_Salesforce Help_: Call a Decision Matrix from an OmniScript](https://help.salesforce.com/s/articleView?id=ind.invoke_decision_matrix_omniscripts.htm&type=5&language=en_US)
- [_Salesforce Help_: OmniStudio Decision Matrix Action Properties](https://help.salesforce.com/s/articleView?id=xcloud.os_decision_matrix_action_properties_for_omniscripts_8353.htm&type=5&language=en_US)
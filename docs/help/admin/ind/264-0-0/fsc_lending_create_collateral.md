---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 724dea9f70af67e2e3d320db1cc5d5cb577bb4af2d18172a29655b653b191648
title: Create a Collateral in Digital Origination for Lending
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_create_collateral.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_create_collateral.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6c8baba5d7ce979a93d8e8a813b29e4bdc1d9bec2e053ad28ea5ab9d3af315ab
description: Loan officers create ‌collateral and add details related to the party financial asset such as liens, insurance policies.
products:
  - Financial Services
release: "264"
---
# Create a Collateral in Digital Origination for Lending

Loan officers create ‌collateral and add details related to the party financial asset such as liens, insurance policies.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d143266e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d143266e71 ">To set up Digital Origination for Lending:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d143266e71 ">Digital Lending permission set</td>

          </tr>
        </tbody>
      </table>

Collateral management begins when the applicant declares a party financial asset as collateral during the loan application stage. Application form and application form product is created upon submission. Then, the underwriter associates a Party Financial Asset with the Collateral.

1. In the App Launcher, select **Digital Lending**.
2. In the menu, select the **Application Form Products**.
3. Open a Application Form Product record.
4. Go to the **Related** tab.
5. Under Application Form Product Collateral, select **New**.
6. Select for a **Collateral Asset**.
7. Select the status of the **Application Form Product Collateral**.
8. Select a Party Financial Asset and any lien associated with the Party Financial Asset.
9. Enter the **Pledged Value**.
    
    A Party Financial Asset Relationship record is created to associate the new Party Financial Asset to the current Application Form Product.
10. Save your changes.

After completing the collateral appraisal, either by a third party or the bank, record details such as due diligence, title clearance, insurance policy, and any legal checks under the Information Verification record.
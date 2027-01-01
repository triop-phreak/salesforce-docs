---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e895514dae8fa36d4c7ab634c1f1fab7bb6a00277d8f6b88e3039d2fb4e665a5
title: Add Pharmacy Benefits Verification to the Care Program Enrollee Record Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_pharmacy_benefits_verification_add_flexcard_to_care_program_enrollee_record_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_pharmacy_benefits_verification_add_flexcard_to_care_program_enrollee_record_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 62911e3d3a300902bb55898370bf8ed871559ef5d58a6f992ff67eee2f23a799
description: Enable case managers to verify the pharmacy benefits coverage details by adding the PharmacyBenefitsVerification Flexcard to the Care Program Enrollee record page.
products:
  - Life Sciences
release: "264"
---
# Add Pharmacy Benefits Verification to the Care Program Enrollee Record Page

Enable case managers to verify the pharmacy benefits coverage details by adding the `PharmacyBenefitsVerification` Flexcard to the Care Program Enrollee record page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud or Health Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d62147e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d62147e69 ">To modify pages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d62147e69 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d62147e69 ">To add flexcards:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d62147e69 ">
              <p>OmniStudio Admin</p>
              <p>AND</p>
              <p>OmniStudio User</p>
              <p>AND</p>
              <p style="margin-bottom:0;">OmniStudio
                User</p>
            </td>

          </tr>
        </tbody>
      </table>

To use pharmacy benefits verification, [install Omnistudio](https://help.salesforce.com/s/articleView?id=ind.lsc_omnistudio.htm&type=5&language=en_US) in your Salesforce org.

1. From the App Launcher, find and select **Care Program Enrollee**.
2. Click a care program enrollee record.
3. Click **Setup**, and select **Edit Page**.
4. Place the Flexcard component at an appropriate spot on the page layout.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_tip.png)
    
    Tip We recommend you to create a dedicated tab on your page for this Flexcard and place it inside that tab.
5. Select the Flexcard component that you placed on the page.
6. In the component properties panel, in Flexcard Name, select **PharmacyBenefitsVerification**.
7. Save your work.

#### See Also

- [Understand Flexcards](https://help.salesforce.com/s/articleView?id=xcloud.os_flexcardsbasics_8118.htm&language=en_US)
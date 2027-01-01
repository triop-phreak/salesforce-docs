---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e22e231bdbea7ebd4124e6f8f00d36594aaf3f15a1498e1272fe88bc32b9735b
title: Add Financial Assistance Program to the Care Program Enrollee Record Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_financial_assistance_program_add_flexcard_to_care_program_enrollee_record_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_financial_assistance_program_add_flexcard_to_care_program_enrollee_record_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3197dfaee0afff5bdc72e1919c3c9039853ae7f1b116c9377dc30b8e80cd6a86
description: Enable your patient services representatives to apply for a financial assistance program on behalf of a patient by adding the FinancialAssistanceProgramContainer FlexCard to the Care Program Enrollee record page.
products:
  - Life Sciences
release: "264"
---
# Add Financial Assistance Program to the Care Program Enrollee Record Page

Enable your patient services representatives to apply for a financial assistance program on behalf of a patient by adding the `FinancialAssistanceProgramContainer` FlexCard to the Care Program Enrollee record page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud or Health Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d237398e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d237398e69 ">To modify pages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d237398e69 ">
              <p>Manage Financial Assistance Program permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Health Cloud
                Starter permission set OR Health Cloud Foundation permission set</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d237398e69 ">To add flexcards:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d237398e69 ">
              <p>Omnistudio Admin permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Omnistudio User permission
                set</p>
            </td>

          </tr>
        </tbody>
      </table>

To add the FlexCard to use Financial Assistance Program, install Omnistudio in your org.

1. From the App Launcher, find and select **Care Program Enrollees**.
2. Open a care program enrollee record.
3. Click **Setup**, and select **Edit Page**.
4. Place the Flexcard component at an appropriate spot on the page layout.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_tip.png)
    
    Tip We recommend that you create a dedicated tab on your page for this Flexcard and place it inside that tab.
5. Select the Flexcard component that you placed on the page.
6. In the component properties panel, in Flexcard Name, select **FinancialAssistanceProgramContainer**.
7. Save your work and activate the page, if needed.

#### See Also

- [_Salesforce Help_: FlexCards](https://help.salesforce.com/s/articleView?id=xcloud.os_flexcards.htm&type=5&language=en_US)
- [_Salesforce Help_: OmniStudio for Life Sciences Cloud](https://help.salesforce.com/s/articleView?id=ind.lsc_omnistudio.htm&type=5&language=en_US)
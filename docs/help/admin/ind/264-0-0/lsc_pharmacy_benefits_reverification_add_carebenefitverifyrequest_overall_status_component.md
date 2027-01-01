---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 770d2c7eb84032445596f878a561f2253b69fc64dcd9bf34492f505efa19c02b
title: Add Real-Time Reverification Updates to Record Pages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_pharmacy_benefits_reverification_add_carebenefitverifyrequest_overall_status_component.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_pharmacy_benefits_reverification_add_carebenefitverifyrequest_overall_status_component.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7d213e38560f8ca03f25979f2172c416f62705d810b484e4bd4eb4fef1f9b424
description: Configure the PharmacyBenefitsVerificationCareBenefitVerifyRequestOverallStatus Flexcard on the care program enrollee and care benefit verify request record pages to provide an at-a-glance view of the entire benefits reverification process and its detailed steps. Minimize manual intervention by showing real-time updates on relevant record pages.
products:
  - Life Sciences
release: "264"
---
# Add Real-Time Reverification Updates to Record Pages

Configure the PharmacyBenefitsVerificationCareBenefitVerifyRequestOverallStatus Flexcard on the care program enrollee and care benefit verify request record pages to provide an at-a-glance view of the entire benefits reverification process and its detailed steps. Minimize manual intervention by showing real-time updates on relevant record pages.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with the Health Cloud or Life Sciences Cloud license. It's also available with these add-on licenses: Agentforce for Life Sciences Cloud or Agentforce for Health Cloud, Flex Credits Metering, Agentforce Employee Agent, Einstein GPT Platform, Einstein GPT Copilot, Einstein GPT Trust, Genie Data Platform Starter, and Einstein GPT Prompt Builder.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d230751e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d230751e68 ">To modify pages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d230751e68 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d230751e68 ">To add flexcards:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d230751e68 ">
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

Before you add the PharmacyBenefitsVerificationCareBenefitVerifyRequestOverallStatus Flexcard on the care benefit verify request and care program enrollee record pages, make sure that you [set up Agentforce for pharmacy benefits reverification](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_pharmacy_benefits_verification_agentforce_setup.htm&type=5&language=en_US).

When you add the PharmacyBenefitsVerificationCareBenefitVerifyRequestOverallStatus flexcard on the care program enrollee record page, the flexcard by default displays the overall status of the latest benefits verification request created for that care program enrollee. In case, there is no benefits verification request present, the flexcard card is not displayed.

1. From the App Launcher, find and select **Care Benefit Verify Request**.
2. Click a care benefit verify request record.
3. Click **Setup**, and select **Edit Page**.
4. Place the Flexcard component at an appropriate spot on the page layout.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_tip.png)
    
    Tip We recommend you to create a dedicated tab on your page for this Flexcard and place it on that tab.
5. Select the Flexcard component that you placed on the page.
6. In the component properties panel, in Flexcard Name, find and select **PharmacyBenefitsVerificationCareBenefitVerifyRequestOverallStatus**.
7. Click **Add Filter**.
8. Select the **Advanced** filter type.
9. In Field, click **Select**.
10. On the Select Field window, from the dropdown, select **Record**, then select **Related Care Benefit Verify Request**, then select **Care Benefit Verify Request Name**, and then click **Done**.
11. Select **Not Equal** as the operator and keep value as blank, and then click **Done**.
12. Save your changes, and activate the page.
13. Similarly, add PharmacyBenefitsVerificationCareBenefitVerifyRequestOverallStatus Flexcard on care program enrollee record page.
    
    Don't add any filters for care program enrollee record page.
14. Save your changes, and activate the page.

#### See Also

- [Understand Flexcards](https://help.salesforce.com/s/articleView?id=xcloud.os_flexcardsbasics_8118.htm&language=en_US)
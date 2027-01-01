---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b56f9a0f643b5e9748fbba89a153dcf7895913097fa24aec3bbfccf244f2038d
title: Add Member Plan from Care Program Enrollee Record Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_pharmacy_benefits_verification_add_member_plan_from_care_program_enrollee_record_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_pharmacy_benefits_verification_add_member_plan_from_care_program_enrollee_record_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fd5e28af36318c9d0fa32fba012601e420feba26874f4fb64ac644da5e0611a5
description: Create a member plan directly from a care program enrollee record page without going to the Member Plan object record page.
products:
  - Life Sciences
release: "264"
---
# Add Member Plan from Care Program Enrollee Record Page

Create a member plan directly from a care program enrollee record page without going to the Member Plan object record page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud or Health Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d156029e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d156029e66 ">To create a member plan</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d156029e66 ">Manage Pharmacy Benefits Verification permission set</td>

          </tr>
        </tbody>
      </table>

Make sure your Salesforce admin has created the Pharmacy Benefit Verification tab on the care program enrollee record page. This tab stores the PharmacyBenefitsVerification Flexcard component, which includes the Add Member Plan button. To learn more, see [Add Pharmacy Benefits Verification to the Care Program Enrollee Record Page](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_pharmacy_benefits_verification_add_flexcard_to_care_program_enrollee_record_page.htm&release=264.0.0&type=5 "Enable case managers to verify the pharmacy benefits coverage details by adding the PharmacyBenefitsVerification Flexcard to the Care Program Enrollee record page.").

Follow these easy steps to create a member plan directly from a care program enrollee record page without having to go to the Member Plan object record page.

1. From the App Launcher, find and select **Care Program Enrollees**.
2. Select a care program enrollee.
3. On the Pharmacy Benefits Verification tab, click **Add Member Plan**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
    
    Note The Pharmacy Benefits Verification tab name can vary based on the admin setup of your Salesforce org.
4. On click of Add Member Plan, a new tab is opened for adding a new member plan. After you’ve added a new member plan, click Save, close the tab and click **Refresh**.
    
    You can see the newly added member plan associated with the care program enrollee in context.

You can now initiate a pharmacy benefits verification request against this newly added member plan.
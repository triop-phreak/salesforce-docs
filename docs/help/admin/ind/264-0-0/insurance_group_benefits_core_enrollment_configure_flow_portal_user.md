---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6d1184f2c0a7103bdcaecfcb7200fa6b11747bbd3958c635953ed03be6562994
title: Configure the Salesforce Flow for Enrollment to Create Portal Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_group_benefits_core_enrollment_configure_flow_portal_user.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_enrollment_configure_flow_portal_user.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a1c0714b2ec8d1e43a201572e8f76add30db3a5b738c6c6968746d6b572ab50f
description: You can use the out-of-the-box (OOTB) Group Enrollment flow to enroll group census members and create insurance policies based on their plan and coverage selection in the group census member plan.
products:
  - Insurance
release: "264"
---
# Configure the Salesforce Flow for Enrollment to Create Portal Users

You can use the out-of-the-box (OOTB) Group Enrollment flow to enroll group census members and create insurance policies based on their plan and coverage selection in the group census member plan.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions of Digital Insurance with Digital Insurance Product Admin Add On, Digital Insurance Group Benefits AddOn, Digital Insurance Group Enrollment AddOn,Digital Insurance Group Benefits Customer Community AddOn, and Digital Insurance Group Benefits Partner Community AddOn licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d322130e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d322130e72 ">To configure flow for bulk enrollment:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d322130e72 ">Digital Insurance Group Enrollment and Digital Insurance Group Enrollment Partner
              Community</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d322130e72 ">To configure flow for individual enrollment:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d322130e72 ">Digital Insurance Group Enrollment, Digital Insurance Group Enrollment Customer
              Community, and Digital Insurance Group Enrollment Partner Community</td>

          </tr>
        </tbody>
      </table>

The OOTB flow doesn’t create portal users. If you want to create portal users for the census members, you can customize the flow.

1. From Setup, in the Quick Find box, enter Flows, then select **Flows**.
2. Click the **Enroll Member** flow.
3. Enter a name for the new flow and leave the other input parameters unchanged.
4. In the flow canvas, select **Create Contacts And Users From Group Census Or Members invocable action**.
5. Set Create Portal User to **True** and provide a valid Profile ID.
    
    If your org has person account enabled, perform step 5 and 6 for Create Accounts And Users From Group Census Or Members invocable action.
6. Save and activate the flow.
7. Add this flow to the Batch Management configured for enrollment.
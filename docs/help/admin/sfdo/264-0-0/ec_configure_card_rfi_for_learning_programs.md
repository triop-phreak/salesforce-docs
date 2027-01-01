---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3f8019296d0e05a3fb13b084849d5287618a2dd802085afe30beb83653fe4bbf
title: Configure Card View and Request for Information for Learning Programs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_configure_card_rfi_for_learning_programs.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_configure_card_rfi_for_learning_programs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3dcd70f63ef4b92b70e451c6d4b8c6a542868a54f2ef9f7cfc4bfc143c915767
description: "Give applicants, students, and families an easy way to view and request more information about learning programs. To present details of learning programs in cards and collect requests for information, configure the EDU Admissions: Create Inquiries from Learning Programs flow and the subflows that it calls, and then configure Flexcards. These configurations support students and applicants to request information about learning programs one at a time."
products:
  - Education
release: "264"
---
# Configure Card View and Request for Information for Learning Programs

Give applicants, students, and families an easy way to view and request more information about learning programs. To present details of learning programs in cards and collect requests for information, configure the EDU Admissions: Create Inquiries from Learning Programs flow and the subflows that it calls, and then configure Flexcards. These configurations support students and applicants to request information about learning programs one at a time.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Enterprise</strong>, <strong class="uicontrol">Unlimited</strong>, <strong class="uicontrol">Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d99892e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d99892e74 ">To create and activate versions of Omnistudio components:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99892e74 ">
              <p>Education Cloud Full Access</p>
              <p>AND</p>
              <p>OmniStudio Admin</p>
              <p>AND</p>
              <p style="margin-bottom:0;">OmniStudio User</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d99892e74 ">To configure flows:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99892e74 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

Students, applicants, or parents submit requests for more information by accessing the EDU Admissions: Create Inquiries from Learning Programs flow. This flow calls the EDU Admissions: Process Academic Interest subflow that also calls two subflows. Configure all of these flows as part of the setup for the card view and request for information for learning programs.

- EDU Admissions: Process Person Account
- EDU Cloud: Inquiry: Academic Interest Processing
- EDU Admissions: Process Academic Interest
- EDU Admissions: Create Inquiries from Learning Programs

1. Create your own versions of the EDU Admissions: Process Person Account and EDU Cloud: Inquiry: Academic Interest Processing flows. See the [Clone and Configure Inquiry Subflows section in Set Up Inquiry Flows](https://help.salesforce.com/s/articleView?id=sfdo.ec_inquiry_flows_setup.htm&release=264.0.0&type=5 "Configure the Education Cloud inquiry management flows.").
    
    If you have cloned and configured these flows as part of inquiry management, skip this step.
2. Create your own version of the EDU Admissions: Process Academic Interest subflow.
    1. From Setup, find and select **Flows**.
    2. Click **EDU Admissions: Process Academic Interest**.
    3. Click **Save as New Flow**.
    4. Enter a name and API name.
    5. Click **Show Advanced**, and then in How to Run the Flow, select **System Context Without Sharing–Access All Data**.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)
        
        Note To make the flows function for unauthenticated guest users, you must update sharing to System Context Without Sharing–Access All Data. However, make this update only if it aligns with your institution's security model. See [Change the Flow Run Context](https://help.salesforce.com/s/articleview?id=platform.flow_distribute_system_mode.htm&type=5).
    6. Save your changes.
    7. Add a subflow element after the original EDU Admissions: Process Person Account subflow element.
    8. Select your cloned version of the EDU Admissions: Process Person Account subflow.
    9. Enter a name and API name, and then update the variables to match the original version.
    10. Delete the original EDU Admissions: Process Person Account subflow element.
    11. Similarly, replace the EDU Cloud: Inquiry: Academic Interest Processing subflow element with your own version.
    12. Save and activate the flow.
3. Similarly, create and configure your own version of the EDU Admissions: Create Inquiries from Learning Programs flow.
    
    Replace the EDU Admissions: Process Academic Interest subflow with your own version and update variables to match the original version.
4. [Give your Experience Cloud site guest users access to your own versions of these flows](https://help.salesforce.com/s/articleView?id=experience.rss_flow_guestuser.htm&type=5&language=en_US).
5. [Create an Omnistudio permission set for Experience Cloud site guest users](https://help.salesforce.com/s/articleView?id=xcloud.os_create_an_omnistudio_permission_set_for_digital_experience_guest_users_7532.htm&type=5&language=en_US).
    
    Give the guest user profile Read access to Omni UI Card.
6. [Assign the Omnistudio permission set for Experience Cloud site guest users](https://help.salesforce.com/s/articleView?id=xcloud.os_assign_an_omnistudio_permission_set_to_digital_experience_guest_users_7611.htm&type=5&language=en_US).
7. Configure and activate your own version of the EDUAdmissionsLearningProgramCardChild Flexcard.
    1. From the App Launcher, find and select **Flexcards**.
    2. Click **EDUAdmissionsLearningProgramCardChild**.
    3. Click **Clone**.
    4. Update the name.
    5. Save your changes.
    6. On the canvas, click the **Request Information** block.
    7. From the Properties panel, under Action, click **RunCreateInquiriesFromLPsFlow**.
    8. In Target App Attributes, update the value of flowName to the name of your version of the EDU Admissions: Create Inquiries from Learning Programs flow.
    9. Click **Activate**.
8. Configure and activate your own version of the EDUAdmissionsLearningProgramCardContainer Flexcard.
    1. From the App Launcher, find and select **Flexcards**
    2. Click **EDUAdmissionsLearningProgramCardContainer**.
    3. Click **Clone**.
    4. Update the name.
    5. Save your changes.
    6. On the canvas, click the child card.
    7. In the Properties panel, update the Flexcard name to the name of your version of the EDUAdmissionsLearningProgramCardChild Flexcard.
    8. Click **Activate**.
9. [Create a sharing rule for Omni UI Card for Experience Cloud site guest users](https://help.salesforce.com/s/articleView?id=xcloud.os_create_sharing_rules_for_digital_experience_guest_users_7680.htm&type=5&language=en_US).
    1. For the rule type, select **Based on criteria**.
    2. Add criteria to filter sharing to your cloned version of the EDUAdmissionsLearningProgramCardChild Flexcard.
        
        - For Field, select **API Name**.
        - For Operator, select **Equals**.
        - For Value, enter the API name of your version of the EDUAdmissionsLearningProgramCardChild Flexcard.
    3. Similarly, add criteria to filter sharing to your cloned version of the EDUAdmissionsLearningProgramCardContainer Flexcard.
    4. Click **Add Filter Logic**, and then enter 1 OR 2.
    5. For access level, select **Read Only**.
    6. Save your changes.
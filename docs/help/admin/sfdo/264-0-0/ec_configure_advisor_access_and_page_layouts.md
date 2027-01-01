---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1d7143a09ff4c9340fd7e3313ee1130225fe53a7b676f37aa307f6c815007a6a
title: Configure Advisor Access and Page Layouts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_configure_advisor_access_and_page_layouts.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_configure_advisor_access_and_page_layouts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 27516c3ee60bfa825e139ae6c12d038dbb1d088a2618a8aff9b59bc08e8e8199
description: Set up advisor permissions and page layouts to manage student competencies, goals, and related activities in Salesforce.
products:
  - Education
release: "264"
---
# Configure Advisor Access and Page Layouts

Set up advisor permissions and page layouts to manage student competencies, goals, and related activities in Salesforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Required Editions"><caption>Required Editions</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d87372e78">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d87372e78 ">To set up your org for career planning and life goals components:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d87372e78 ">
              <p>Education Cloud Full Access permission set</p>
              <p>AND</p>
              <p>Omnistudio Admin permission
                set</p>
              <p>AND</p>
              <p>Omni Studio Designer</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Omni Studio Runtime</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Provide the required advisor profile permissions for managing tasks:
    1. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
    2. From the list, find Standard User and click **Clone**.
    3. Enter a profile name.
    4. Save your changes.
    5. Select your new profile and click **Edit**.
    6. Under General User Permissions, enable **Access Activities** and **Edit Tasks**.
    7. Save your changes.
    8. Make sure that the profile is added to the advisor user.
2. To make sure that a separate record type is used when an advisor creates competencies from the CRM, create a competency record type.
    1. From the object management settings for competency, go to **Record Types**.
    2. Click **New**.
    3. Enter a record type label, and then press Tab to automatically fill the record type name.
    4. Select the profile that you created in step 5 as the profile that you want to grant access to this record type.
    5. Select the page layout that users with this profile see for records with this record type.
    6. Save your changes.
3. To make sure that a separate record type is used when a student creates involvement groups from the portal, create an involvement group record type.
    1. From the object management settings for involvement group, go to **Record Types**.
    2. Click **New**.
    3. Enter a record type label, and then press Tab to automatically fill the record type name.
    4. Select the profile that you created in step 4 as the profile that you want to grant access to this record type.
    5. Select the page layout that users with this profile see for records with this record type.
    6. Save your changes.
4. Provide the required permissions for advisors:
    1. From Setup, in the Quick Find box, enter Permission, and then select **Permission Sets**.
    2. From the list, find Education Cloud Full Access and click **Clone**.
    3. Enter a label, API name, and description.
    4. Save your changes.
    5. Select your new permission set. Under Apps, click **Object Settings**.
    6. Select **Competency**, and then click **Edit**.
    7. Under Object Permissions, select **Read** and **Edit**.
    8. Under Field Permissions, select **Read Access** and **Edit Access** for all fields.
    9. Similarly, provide access to these object fields as shown in the table.
        
           
        | Object | Object Permissions | Field | Required Field Permission |
        | --- | --- | --- | --- |
        | Assessment | Read, Create, Edit | ContactID, OmniProcessId | Read, Edit |
        | AssessmentQuestionResponse | Read | ResponseValue | Read |
        | CompetencyRelatedObject | Read | All fields | Read |
        | InvolvementGroupMember | Read, Create, Edit | All fields | Read, Edit |
        | PersonCompetency | Read, Create, Edit | All fields | Read, Edit |
        | GoalAssignment | Read, Create, Edit | CustomGoalName, Description, TargetCompletionDate, StartDate, Category, Status | Read, Edit |
        | Task | Read | AccountId | Read, Edit |
        | OpenActivity | Read | AccountId | Read, Edit |
    10. Save your changes.
    11. Assign the permission set to an advisor.
5. Create a sharing set for the users who apply for themselves.
    1. From Setup, in the Quick Find box, enter Digital Experiences, and then select **Settings**.
    2. Do one of these actions:
        
        To create a sharing setting, under Sharing Sets, click **New**. Enter a label name for the sharing setting.
        
        To use an existing sharing setting, click **Edit** action for the sharing setting.
    3. Under Select Profiles, add your student profile to Selected Profiles.
    4. Select the Account object.
    5. In the Configure Access section, click **Set Up**.
        
        Select these fields:
        
        User: **Account.PersonContact**
        
        Target Account: **PersonContact**
        
        Access Level: **Read/Write**
    6. Click **Update**.
    7. Select the Involvement Group Member object.
    8. In the Configure Access section, click **Set Up**.
    9. Select these fields:
        
        User: **User.Contact**
        
        Target Involvement Group Member: **Contact**
        
        Access Level: **Read/Write**
    10. Click **Update**.
    11. Save your changes.
6. Add the Open Activities related list to the Goal Assignment object page layout:
    1. From the object management settings for goal assignment, go to **Page Layouts**.
    2. In the Page Layout Editor, drag **Open Activities** into the Related Lists section of the page layout, and then save your changes.
    3. Click **Page Layout Assignment** and assign the layout to the advisor profile.
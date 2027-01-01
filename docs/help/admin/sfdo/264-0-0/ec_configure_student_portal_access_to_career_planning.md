---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cbd05e55186846dc58924b4ca3a13290b26fd825d3541be1c2ebf53c54d8e4a1
title: Configure Student Portal Access to Career Planning
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_configure_student_portal_access_to_career_planning.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_configure_student_portal_access_to_career_planning.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 31606d95c55af127318885cad7c7ff82d69cea6fb2b63e3e6c4e06788322bb87
description: Set up student profiles, permission sets, record types, and sharing so students can work with career-planning records and access assessments in the portal.
products:
  - Education
release: "264"
---
# Configure Student Portal Access to Career Planning

Set up student profiles, permission sets, record types, and sharing so students can work with career-planning records and access assessments in the portal.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Required Editions"><caption>Required Editions</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d90767e78">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d90767e78 ">To set up your org for career planning and life goals components:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d90767e78 ">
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

1. Provide the required profile permissions for managing tasks:
    1. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
    2. From the list, find Customer Community Plus User and click **Clone**.
    3. Enter a profile name.
    4. Save your changes.
    5. Select your new profile and click **Edit**.
    6. Under General User Permissions, enable **Access Activities** and **Edit Tasks**.
    7. Save your changes.
    8. Make sure that the profile is added to the portal user.
2. To make sure that a separate record type is used when a student creates competencies from the portal, create a competency record type.
    1. From the object management settings for competency, go to **Record Types**.
    2. Click **New**.
    3. Enter a record type label, and then press Tab to automatically fill the record type name.
    4. Select the profile that you created in step 4 as the profile that you want to grant access to this record type.
    5. Select the page layout that users with this profile see for records with this record type.
    6. Save your changes.
3. Provide the required permissions for portal users:
    1. From Setup, in the Quick Find box, enter Permission, and then select **Permission Sets**.
    2. From the list, find Education Cloud for Experience Cloud Access and click **Clone**.
    3. Enter a label, API name, and description.
    4. Save your changes.
    5. Select your new permission set.
    6. Under Apps, click **Object Settings**.
    7. Select **Competencies**, and then click **Edit**.
    8. Under Object Permissions, select **Create** and **Edit**.
    9. Under Field Permissions, select **Read Access**.
    10. Similarly, provide access to these object fields as shown in the table.
        
           
        | Object | Object Permissions | Field | Required Field Permission |
        | --- | --- | --- | --- |
        | OmniProcess | Read, Create, Edit | IsActive, Description, Language, SubType, Type, IsWebCompEnabled | Read |
        | Assessment | Read, Create, Edit | ContactID, OmniProcessId | Read, Edit |
        | AssessmentQuestionResponse | Read | ResponseValue | Read |
        | OmniProcessCompilation | Read | All fields | Read |
        | OmniScriptSavedSession | Read, Create, Edit | All fields | Read, Edit |
        | InvolvementGroup | Read, Create, Edit | All fields | Read, Edit |
        | InvolvementGroupMember | Read, Create, Edit | All fields | Read, Edit |
        | PersonCompetency | Read, Create, Edit | All fields | Read, Edit |
        | CompetencyRelatedObject | Read | All fields | Read |
        | GoalAssignment | Read, Create, Edit | CustomGoalName, Description, TargetCompletionDate, StartDate, Category, Status | Read, Edit |
    11. Save your changes.
    12. Assign the permission set to a student portal user.
4. Configure picklist values for these object fields.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d90767e559">Object</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d90767e562">Fields</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d90767e559 ">Involvement Group</td>

                <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d90767e562 ">
                  <ul>
                    <li>Activity Season</li>

                    <li>Category </li>

                    <li>Leader</li>

                    <li>Mode</li>

                    <li>Role</li>

                    <li>Status </li>

                    <li>Type</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d90767e559 ">Involvement Group Member</td>

                <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d90767e562 ">Role</td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d90767e559 ">Competency</td>

                <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d90767e562 ">Category</td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d90767e559 ">Person Competency</td>

                <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d90767e562 ">
                  <ul>
                    <li>Proficiency Level</li>

                    <li>Verification Status</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d90767e559 ">Person Trait</td>

                <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d90767e562 ">
                  <ul>
                    <li>Category</li>

                    <li>Source Type</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d90767e559 ">Person Affinity</td>

                <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d90767e562 ">
                  <ul>
                    <li>Category</li>

                    <li>Sub Category</li>

                    <li>Source</li>

                  </ul>
                </td>

              </tr>
            </tbody>
          </table>
    
    1. From the object management settings for the object, go to **Fields & Relationships**.
    2. Add the picklist values.
    3. Save your changes.
5. To make sure your users can see related activities on the record, ensure their default record page view in Salesforce is set to **Related Lists**. See [Personalize Your Record Activities View Settings](https://help.salesforce.com/s/articleView?id=xcloud.user_record_activities_view_set.htm&language=en_US).
6. By default, students can't access person competency records that they don't own but were created for them. These records may not be shareable using sharing rules. To set up access to students for such person competency records, update the owner of the person competency records to the student person ID. See [Sharing and Record Access Features](https://help.salesforce.com/s/articleView?id=platform.managing_the_sharing_model.htm&type=5&language=en_US).
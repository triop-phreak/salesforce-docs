---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c63f241e75d66fd12bea3684f63094e0a8b45f8869bd709d596e609363bb4667
title: Update Sharing Settings for Surveys
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/surveys_sharing_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.surveys_sharing_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3dc8932ff5905eea08dcf87b4ad73a9e6e8c387af14af7bbd8a73fac3de373df
description: Authorize participants to participate in surveys when they’re invited to do so.
products:
  - Health
release: "264"
---
# Update Sharing Settings for Surveys

Authorize participants to participate in surveys when they’re invited to do so.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
                Cloud</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d188585e66">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d188585e66 ">To configure Surveys:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d188585e66 ">Read, Create, Edit, and Delete on Surveys, Survey Invitations,
              Survey Responses, and Survey Subjects</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d188585e66 ">To give end users the ability to read and respond to
              surveys:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d188585e66 ">
              <p>Customer Community + License </p>
              <p>AND</p>
              <p>Read on Survey
                Invitations</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Read and Create on Survey
                Responses</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, enter Sharing Settings in the **Quick Find** box, then select **Sharing Settings**.
2. Configure the sharing settings for surveys and survey invitations.
    
      
    | Settings | Default Internal Access | Description |
    | --- | --- | --- |
    | Survey | Private | Only participants with a link to the survey can access it. |
    | Survey Invitation | Private | Only participants with a survey invitation can open the survey. |
3. If the participant isn’t already a member of your Health Cloud site, add them.
    
    External users can only view Health Cloud surveys from within a site.
    
    1. To add the participant to the site, open their care plan and select the Care Team tab and select **Add Care Team Member**.
    2. Enter the participant’s name and role and select **Add Member to Community**.
    3. On the Contact page’s action menu, select **View Customer User**. Ensure that the profile is Customer Community Plus User.
    4. Assign the Read permission for **Surveys** and **Survey Invitations**.
    5. Assign the Create, Read, and Update permissions for **Survey Responses**.
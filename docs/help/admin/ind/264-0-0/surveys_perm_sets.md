---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 74aa2a6a1c65bb804965a47a00d854c240f43cfec23bdb7a1e23f26b8a56e03d
title: Set Feedback Survey Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/surveys_perm_sets.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.surveys_perm_sets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3df4dbf953082b9b51b8b0fb2b6ac8ad9b6d88aa41072fa30b8f7512080d5f9a
description: To enable users to use surveys, provide permission sets and site member access to the survey-related objects.
products:
  - Health
release: "264"
---
# Set Feedback Survey Permissions

To enable users to use surveys, provide permission sets and site member access to the survey-related objects.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d170092e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d170092e66 ">To configure Surveys:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d170092e66 ">Read, Create, Edit, and Delete access on Surveys, Survey Invitations, Survey
              Responses, and Survey Subjects</td>

          </tr>
        </tbody>
      </table>

1. To find the list of delivered permission sets, enter Permission Sets in the Quick Find box, then select **Permission Sets**.
2. Clone **Health Cloud Admin** and enter a new name for the cloned permission set.
3. From **Object Settings** of the cloned permission set, give the admin permission set the ability to create and distribute assessments.
    - **Surveys**: Read
    - **Survey Invitations**: Read, Create, Edit, Delete
    - **Survey Responses**: No Access
4. Save your changes.
    
    Make sure to assign the cloned permission set to your users.
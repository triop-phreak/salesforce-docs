---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 510a420f022a3152975a1fdf0d72304e5d6f44077a216ee895aef1a2186dcf6c
title: Send Survey Invitations to Patients
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/surveys_invitations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.surveys_invitations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8ece8c255dfa7e5d6b8a4fb8f7894129d8a773e1aa50fd2f988b7c601c35d068
description: Invite patients to participate in a survey by sending them a link in an email. Create that email using an email template.
products:
  - Health
release: "264"
---
# Send Survey Invitations to Patients

Invite patients to participate in a survey by sending them a link in an email. Create that email using an email template.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d225695e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d225695e66 ">To view Setup and Configuration for Surveys:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d225695e66 ">Read, Create, Edit, and Delete on Surveys, Survey Invitations, Survey
              Responses, and Survey Subjects</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d225695e66 ">To give end users the ability to read and respond to surveys:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d225695e66 ">
              <p>Read on Surveys, Survey Invitations</p>
              <p style="margin-bottom:0;">AND</p>
              <p style="margin-bottom:0;">Read and Create on Survey
                Responses</p>
            </td>

          </tr>
        </tbody>
      </table>

1. In Setup, find the admin permission set you want to edit, by entering Permission Sets in the Quick Find box, then selecting **Permission Sets**.
2. Assign these permissions to the profiles that administer surveys
    1. Read for the Surveys object.
    2. Read, Create, Edit, and Delete for the Survey Invitations object.
3. Next, give end users the ability to read and respond to surveys. In the Patient tab, click **Care Plans** | **Care team** | **Add member to community**
4. On the Contact page, under **Change Record Type**, click **Enable Customer User**. Select Customer Community Plus for the profile.
5. Assign these permissions to the Customer Community Plus profile:
    1. Read for the Surveys object.
    2. Read for the Survey Invitations object.
    3. Create, Read, and Update for the Survey Responses object.
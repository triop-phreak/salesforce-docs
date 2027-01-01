---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6f60bfad58dad63a9e6784a9dcc94072dd6035744c729de5dca5bfe33706345b
title: Manually Register a User for the Participant Portal
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/prog_case_mgmt_register_user_participant_portal.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_register_user_participant_portal.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1d37c1fb3f0767c058050950c0628ae5ff5c2b50401702aa9023fffbfebd7f8d
description: Set up the Participant Portal site for manual registration by configuring the contact page layout and creating logins for participants.
products:
  - Industry Solutions
  - Education
  - Nonprofit
  - Public Sector
release: "264"
---
# Manually Register a User for the Participant Portal

Set up the Participant Portal site for manual registration by configuring the contact page layout and creating logins for participants.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Nonprofit Cloud, Track Applications, and Program Management enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d2941e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2941e73 ">To manually register a user for the participant portal:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2941e73 ">
              <p>Create and Set Up Experiences</p>
              <p>AND</p>
              <p>Manage External Users</p>
              <p>AND</p>
              <p>Advanced Program Management permission set</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Education Cloud Full Access permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the object management settings for contact, go to **Page Layouts**.
2. Add the **Enable Customer User** and **View Customer User** actions to the page layout.
3. Save your changes.
4. From the contact record for the participant, click **Enable Customer User**.
5. Set the username, profile, and other user details.
6. Save the user record.
7. Notify the participant of their login credentials.
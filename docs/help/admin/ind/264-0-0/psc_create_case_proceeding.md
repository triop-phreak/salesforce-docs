---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e4630a901725c50f52611cc1260f41e66e0413e91d47d3c3ff3f2552735e2bdc
title: Create a Case Proceeding
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_create_case_proceeding.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_create_case_proceeding.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 127f4368c3fda3390a5bbeeed9bbdee5910e52ef8a16e7481f33e1c5c503b651
description: Create case proceeding records to track the details of criminal or civil legal proceedings in Public Sector.
products:
  - Public Sector
release: "264"
---
# Create a Case Proceeding

Create case proceeding records to track the details of criminal or civil legal proceedings in Public Sector.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d86723e64">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d86723e64 ">To create case proceedings and add participants and infractions:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d86723e64 ">Case Proceedings</td>

            </tr>
          </tbody>
        </table>

Before you create a case proceeding, make sure that you have a public complaint and a case for it. See [Document an Incident by Using the Complaint Intake Guided Flow](https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_complaints_incidents_document_incident.htm&type=5&language=en_US) and [Create a Case Related to a Public Complaint](https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_complaints_incidents_create_case.htm&type=5&language=en_US).

To create a case proceeding:

1. In the Public Sector: Investigative Case Management app, click the app navigation menu and select **Cases**.
2. Select a case.
3. Click the **Case Proceedings** tab, and click **New**.
4. Enter a name. For example, enter Child Welfare and Protection.
5. Select a case filing date and time.
6. Select a type. For example, select **Court Action**.
7. Optionally, add a description and specify a sub type, start and end date and time, and status.
8. Save your work.

## Add Participants

Add the parties related to a case proceeding and assign roles to them.

### Add Case Participants to a Case Proceeding by Using a Quick Action

Use a quick action to find existing case participants and add them to a proceeding.

1. From the App Launcher, find and select **Case Proceedings**.
2. Select a case proceedings record.
3. From the action menu, select **Add Participants**.
4. Select the participants to add, and select a role and status for each person.
5. Click **Next**.

### Add Participants to a Case Proceeding One at a Time

Add individual participants to a case proceeding.

1. From the App Launcher, find and select **Case Proceedings**.
2. Select a case proceedings record.
3. On the Case Proceeding Participants related list, click **New**.
4. For Participant, find and select an account or contact.
5. For Status, select **Active**.
6. Select a role for the participant.
7. Optionally, select a participation type.
8. Save your work.

## Add an Infraction

Record offenses or violations related to case proceedings.

1. From the App Launcher, find and select **Case Proceedings**.
2. Select a case proceedings record.
3. On the Case Proceeding Infractions related list, click **New**.
4. For Infraction, find and select a regulatory code violation.
5. Optionally, enter an infraction reporting reason, select an infraction reporting type, and select a status.
6. Save your work.
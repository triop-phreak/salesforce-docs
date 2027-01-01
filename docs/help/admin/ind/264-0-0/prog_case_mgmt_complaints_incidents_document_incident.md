---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c420ab17179b29a4257691e8e9d71d2394dc7e79a16ea935c0272b23041392ab
title: Document an Incident by Using the Complaint Intake Guided Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/prog_case_mgmt_complaints_incidents_document_incident.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_complaints_incidents_document_incident.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e2c5d0028764305bac55247941489ecd06495b3766c45dc48b4073c70e696d59
description: Use a guided flow to collect information when someone reports an incident or concern about the health, safety, behavior, or well-being of a member of the community. Add allegations and participants as you learn more.
products:
  - Industry Solutions
  - Education
  - Nonprofit
  - Public Sector
release: "264"
---
# Document an Incident by Using the Complaint Intake Guided Flow

Use a guided flow to collect information when someone reports an incident or concern about the health, safety, behavior, or well-being of a member of the community. Add allegations and participants as you learn more.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Education Cloud, Nonprofit Cloud, and Public Sector Solutions. <a href="https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_complaints_incidents_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Complaint Management. Then learn about how your product handles permissions and how to assign them.">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d4638e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4638e64 ">To create a public complaint by using the complaint intake guided flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4638e64 ">
              <p>Complaints Management Access AND Industries Assessment AND Interaction Summary AND OmniStudio
                User permission sets</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Education Cloud Full Access AND OmniStudio User permission sets</p>
            </td>

          </tr>
        </tbody>
      </table>

Use the complaint intake guided flow to efficiently collect information about the concerns and incidents that community members report to your agency, department, or organization. Quickly capture the reporter’s details and high-level details about the incident. Then, complete assessment questions to get more specific information. If the reporter doesn’t have enough time or doesn’t have the details of what occurred, enter a summary in the Running Notes field, and then add the information later by using the Add Allegation and Add Participants guided flows.

1. From the App Launcher, find and select **Public Complaints**.
2. Click **New Guided Intake**.
3. If the reporter wants to remain anonymous, in Reporter Confidential, select **Yes**.
4. Specify the complaint details.
    1. In Title, enter a brief description of the issue.
    2. Select a priority and a status.
    3. To add open-ended comments about the incident, such as the nature and severity of the allegations, enter text in Running Notes.
    4. Enter the reporter’s details, including their name, organization, phone, and email address.
    5. In Incident Details, enter the date, location, participants, and the reporter’s observations.
5. To add participants and ask assessment questions about the allegations, select **Add Allegations and Participants Details**.
6. In Participants, search for and select an existing account or contact by first name, last name, or city. To create a record for a participant, click **Create Account** or **Create Contact**.
7. Select a role and a status for each participant.
8. In Allegation, select a type and, if appropriate, a subtype to characterize the concern. Then, click **Add**.
9. Click **Next**.
10. Answer the questions to capture information about the reported concern. When you’re finished, click **Next**, and then click **Done**.
    
    The flow creates a public complaint record that contains the intake details that you collected and an Interaction Summary. If you added allegations and participants, the flow creates related complaint participant and assessment records.
11. Add allegations after the public complaint is created.
    1. On the public complaint record page, go to the Assessments related list.
    2. Click **Add Allegation**.
    3. Enter the details of the new allegation.
    4. Click **Done**.
12. Add participants after the public complaint is created.
    
    1. On the public complaint record page, go to the Complaint Participant related list.
    2. Click **Add Participant**.
    3. Search for and add existing contacts or person accounts by first name, last name, or city. Or, create contacts or accounts.
    4. Specify a role and a status for each participant.
    5. Click **Done**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-program_case_management-264-0-0-production-enus/8f23355f-d41d-40a1-996a-f943fbf3e4d3/images/icon_note.png)
    
    Note Person accounts were not built to work with Nonprofit Success Pack and therefore, are not supported for use with NPSP. If Person Accounts are not already enabled in your org, don't enable them. Once you turn on Person Accounts in your organization, you can't turn the feature off. See NPSP and Person Accounts in [NPSP FAQ](https://help.salesforce.com/s/articleView?id=sfdo.npsp_faq.htm&language=en_US).
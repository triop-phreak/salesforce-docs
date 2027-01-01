---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 14a74f3c2cb38fe7ece42b1c7b085d496e1ca9a3ec1a832ebb8a357ce0d4b319
title: Set Up the Add Complaint Participants Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/prog_case_mgmt_complaints_incidents_flow_setup_participants.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_complaints_incidents_flow_setup_participants.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: be83fdca8c2c9aa1a24bb8f8943dbdb29426d3ce178721131774f0a7552a29f4
description: Activate the Omniscript that adds participants to a public complaint, and configure the button that users click to start the flow.
products:
  - Industry Solutions
  - Education
  - Nonprofit
  - Public Sector
release: "264"
---
# Set Up the Add Complaint Participants Flow

Activate the Omniscript that adds participants to a public complaint, and configure the button that users click to start the flow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Education Cloud, Nonprofit Cloud, and Public Sector Solutions. <a href="https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_complaints_incidents_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Complaint Management. Then learn about how your product handles permissions and how to assign them.">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d1290e61">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1290e61 ">To access the Public Complaint object:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1290e61 ">
              <p>Complaints Management Access permission set</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Education Cloud Full Access permission set</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1290e61 ">To create custom buttons or links and to edit page layouts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1290e61 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Complaint intake includes an Omniscript guided flow that adds participants to a public complaint. The Omniscript doesn’t require customization, but you must activate it. Then, configure the button that opens the flow.

## Activate the Add Complaint Participants Omniscript

Activate the Omniscript that enables users to add complaint participants by using a guided flow.

1. From the App Launcher, find and select **Omniscripts**.
2. Expand **SPCM/AddComplaintParticipants**, and then select **AddComplaintParticipants (Version 1)**.
3. Click **New Version**, and then click **Activate Version**.

## Configure the Add Participant Button

Enable users to open the add participants guided flow from the Complaint Participant related list on public complaint records.

1. To create the button, from Setup, in Object Manager, select **Complaint Participant**.
2. Click **Button, Links, and Actions**, and then click **New Button or Link**.
3. Specify these details.
    1. Enter Add Participant as the label, and then press Tab to populate the API name.
    2. Select **List Button** as the display type.
    3. Select **Display in existing window with sidebar** as the behavior.
    4. Select **URL** as the content source.
    5. In the field formula box, enter the URL for the active AddComplaintParticipants Omniscript followed by an ampersand and the contextId for the target object, Complaint Participant.
        
        To get the URL, in Omnistudio, go to the active AddComplaintParticipants Omniscript, and in the highlights panel, click ![Downward-pointing triangle](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-program_case_management-264-0-0-production-enus/8f23355f-d41d-40a1-996a-f943fbf3e4d3/program_case_management/images/prog_case_mgmt_show_more_icon.png), and then select **How To Launch**. Look for the Lightning URL. The formula looks like this: `[Lightning-URL]&c__ContextId={!ComplaintParticipant.Id}`
4. Save your work.
5. To add the button to the Complaint Participant related list for public complaints:
    1. In Object Manager, select **Public Complaint**.
    2. Click **Page Layouts**, and then click **Public Complaint Layout**.
    3. Select **Related Lists**.
    4. If necessary, add **Complaint Participant** to the related lists.
    5. In Complaint Participant, click ![Single wrench icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-program_case_management-264-0-0-production-enus/8f23355f-d41d-40a1-996a-f943fbf3e4d3/program_case_management/images/prog_case_mgmt_related_list_properties_icon.png).
    6. Expand **Buttons**, and then add **Add Participant** to the Selected Buttons list.
    7. Save your work.
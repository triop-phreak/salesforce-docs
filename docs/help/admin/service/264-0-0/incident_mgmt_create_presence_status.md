---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f56a0f695741f9f231783fbb907033874cb0da48927ebab763d56cff20a1f26f
title: Set Up an Incident Presence Status
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/incident_mgmt_create_presence_status.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.incident_mgmt_create_presence_status.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eeeb6800085e418b79e28c0a2140774093a4b7df3438ff6b0908ec19c331bfa4
description: Let support reps assigned to the Incident channel mark themselves as available to resolve incidents.
products:
  - Service Cloud
release: "264"
---
# Set Up an Incident Presence Status

Let support reps assigned to the Incident channel mark themselves as available to resolve incidents.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d106920e55">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d106920e55 ">To set up Omni-Channel:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d106920e55 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d106920e55 ">To modify permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d106920e55 ">Manage Profiles and Permission Sets</td>

          </tr>
        </tbody>
      </table>

1. In Setup, from the Quick Find box, enter Presence Statuses, and then select **Presence Statuses**.
2. Click **New**.
3. Enter a status name and developer name.
4. Set the status to **Online** to let support reps receive new incident work.
5. Select **Incident** as the channel.
6. Save your changes.
7. Give users access to the Omni-Channel presence status.
    1. In Setup, from the Quick Find box, enter Permission Sets, and then select **Permission Sets**.
    2. Click **New**.
    3. Enter a label and an API name.
    4. Save your changes.
    5. Under the permission set’s Apps section, select **Service Presence Statuses Access**.
    6. Click **Edit**.
    7. Add the Incident presence status and save.
    8. Select **Manage Assignments**.
    9. Click **Add Assignments** and add users with the Service Cloud User license. Click **Assign**.
    10. Save your changes.
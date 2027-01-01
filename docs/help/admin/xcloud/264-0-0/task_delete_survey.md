---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0a7f354bc4c08402956a7b775ebed351c3d3bc62efc28cd2501c81c8d351c0a4
title: Delete a Survey
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/task_delete_survey.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.task_delete_survey.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 412e7f6141896e65dad75aee56fd07fe623fb3a811b5f81007b18a4f88ff7c9a
description: Delete a survey that you no longer require.
products:
  - Feedback Management
  - Service Cloud
  - Cross Cloud
release: "264"
---
# Delete a Survey

Delete a survey that you no longer require.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small editions"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with the Survey Response Pack, Feedback Management - Starter, and Feedback Management - Growth licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d17939e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17939e73 ">To delete a survey:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17939e73 ">View Setup and Configuration</td>

          </tr>
        </tbody>
      </table>

To delete a survey, you must delete access on the survey object and edit access on the survey record that you want to delete. Only survey owners and users with edit permissions on the survey can delete the survey.

If a process or a survey invitation rule refers to a survey, you can’t delete the survey before you delete the flow, flow elements, or the survey invitation rules that refer to it. Before you delete a survey, ensure that there’s no active version of that survey.

When you delete a survey, all versions of the survey and their associated invitations and responses get deleted. Also, if you delete all versions of a survey, the survey is automatically deleted. When you delete a survey version, the responses for that version get deleted and they can’t be recovered. Before you delete a survey, you must disassociate any data mappers associated with that survey.

You can’t recover a deleted survey or survey version from the recycle bin. If you delete a survey invitation or survey responses without deleting the parent survey version, you can recover it from the recycle bin.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/images/icon_note.png)

Note Deleting a flow version that's associated with a survey permanently deletes the survey version and all related survey invitations, survey response and survey question response records. These records aren't moved to the Recycle Bin and can't be recovered.

1. From the App Launcher, select **Surveys**.
2. On the Surveys tab, click ![Dropdown](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/feedback_management/images/surveys_list_page_dropdown_menu_icon.png) for the survey record that you want to delete, and select **Delete**.
3. When prompted, click **Delete**.
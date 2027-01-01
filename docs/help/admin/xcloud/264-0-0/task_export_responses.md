---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5395f18e90a6adc2f16dd4b37251f3034ca139929d733c045253ff6aa5a65d83
title: Export Survey Responses
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/task_export_responses.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.task_export_responses.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 267164cbea931f2cef8214d0d6520c1370b99556e6f737e00bd8f71179be200d
description: Export responses for a survey version from the Analyze tab of the Survey Builder. Enable Survey Owners Can Manage Responses on the Survey Settings page to enable survey record owners to export responses associated with their invitations.
products:
  - Feedback Management
  - Service Cloud
  - Cross Cloud
release: "264"
---
# Export Survey Responses

Export responses for a survey version from the Analyze tab of the Survey Builder. Enable Survey Owners Can Manage Responses on the Survey Settings page to enable survey record owners to export responses associated with their invitations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small editions"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with the Survey Response Pack, Feedback Management - Starter, and Feedback Management - Growth licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d16330e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16330e73 ">To export survey responses:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16330e73 ">
              <a href="https://help.salesforce.com/s/articleView?id=xcloud.concept_create_send_permission.htm&amp;release=264.0.0&amp;type=5" title="Give your users the user and object permissions they need to create and send surveys.">Permissions to create surveys</a>
            </td>

          </tr>
        </tbody>
      </table>

1. With a survey open in the Survey Builder, go to the Analyze tab.
2. Select the version for which you want to export responses.
3. Click **Export Responses**.
4. Define your filter criteria, and click **Send Email**.
5. To export responses related to a particular object, select the object from the Associated Object menu.
6. Download the response file from the email you receive.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/images/icon_note.png)
    
    Note You can also share, download, and delete the response file from the Owned by Me section of Files in your org.

The header in the response table of the exported .csv file contains all the survey questions. Each row contains a participant's response to each question in the survey. If the survey contains ranking or multiple selection questions, the response table contains another row after the header: The row lists ranking items for the ranking questions and answer choices for the multiple selection questions. For a ranking question, each response row contains the rank provided by the participant for each ranking item. For a multiple selection question, each response row contains the answer choices selected by the participant. If a cell storing an answer choice is empty, it means that the participant didn't select that answer choice.
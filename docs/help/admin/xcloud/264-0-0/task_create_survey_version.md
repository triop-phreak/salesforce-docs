---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a4365e50e7f69638619d66e3611779e08390d04652ab55c98983de941c1b2b83
title: Create a Survey Version
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/task_create_survey_version.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.task_create_survey_version.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 326178dcae91c112d76ccdb5ca654140fb91b22505118f3ab852a70226ecbab3
description: Create a version of a survey to duplicate its questions and logic. The new survey version is related to the original survey record in Salesforce.
products:
  - Feedback Management
  - Service Cloud
  - Cross Cloud
release: "264"
---
# Create a Survey Version

Create a version of a survey to duplicate its questions and logic. The new survey version is related to the original survey record in Salesforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small editions"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with the Survey Response Pack, Feedback Management - Starter, and Feedback Management - Growth licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d19425e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19425e73 ">To create a survey version:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19425e73 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=xcloud.concept_create_send_permission.htm&amp;release=264.0.0&amp;type=5" title="Give your users the user and object permissions they need to create and send surveys.">Permissions to create surveys</a>
              </p>
            </td>

          </tr>
        </tbody>
      </table>

1. On the Surveys tab, click **![The dropdown menu icon on the surveys list view page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/feedback_management/images/surveys_list_page_dropdown_menu_icon.png)** for a survey record and select **Open Latest Version**.
2. If prompted, click **Open**.
3. Click **![Dropdown menu in the Survey Builder](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/feedback_management/images/survey_builder_menu.png)**, select **Create New Version**, and then select **Yes**.**Create New Version** | **Yes**.
4. Make the required changes to the survey and save it.
5. To finish the survey so that you can send it, click **Activate**.
    
    You can invite people to take only the active version.

Use the version selector in Survey Builder to switch between versions.
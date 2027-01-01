---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 76512f0a8d864bdf6ed26bb240bae83a1b662d17d838a04bf10d8a705420b2d5
title: Refresh Survey Sharing Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_surveys_refresh_survey_sharing_logic.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_surveys_refresh_survey_sharing_logic.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2eb6dc8779debd8b97cf147b5a5515f628f15d50b261f72c3acf6f38747819bf
description: Recalculate the survey sharing logic and generate survey invitation share records for a specified territory. Run this batch job to make sure that the right users have access when territory alignments change.
products:
  - Life Sciences
release: "264"
---
# Refresh Survey Sharing Data

Recalculate the survey sharing logic and generate survey invitation share records for a specified territory. Run this batch job to make sure that the right users have access when territory alignments change.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d40508e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d40508e66 ">To create a survey:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40508e66 ">Life Sciences Commercial Admin</td>

          </tr>
        </tbody>
      </table>

Before you begin, turn on the `SurveyInvitationSharingHandler`.

1. From the App Launcher, find and select **Admin Console**.
2. On the Admin Console setup page, click **Territory Management**.
3. In the navigation bar, select **Share Survey**.
4. On the Share Survey Setup page, click **Run Now**.
5. Under Run Share Survey Invitation and Responses, in the Hierarchy field, search for and select a territory.
6. Click **Run**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
    
    Note
    
    This job uses Provider Account Territory Info (PATI) records to refresh the data. If the PATI records are missing or incomplete for the selected territory or its child territories, the job can't update the survey data.

#### See Also

- [Manage Trigger Handlers](https://help.salesforce.com/s/articleView?id=ind.lsc_trigger_handler_manage.htm&language=en_US)
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3a5435d81fd45a57039e8cedba69ae8fc96c719c2aaa62ea73e924d17fdda5fe
title: Sync Survey Responses to Salesforce Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_surveys_link_survey_invitation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_surveys_link_survey_invitation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cd654e13c2b61e4f0eb68b428778c4d9a83ee53341c320acf6ecec15c734c94f
description: Sync survey responses to Salesforce objects by creating a schedule-triggered flow.
products:
  - Life Sciences
release: "264"
---
# Sync Survey Responses to Salesforce Objects

Sync survey responses to Salesforce objects by creating a schedule-triggered flow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d194584e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d194584e66 ">To create a flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d194584e66 ">Life Sciences Commercial Admin</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Flows**.
2. Click **New**.
3. On the New Automation page, click **Scheduled Automations**, and then click **Schedule-Triggered Flow**.
    
    This job synchronizes survey responses submitted from a mobile device with your core Salesforce objects.
4. Select the start date and frequency.
5. In Flow Builder, add an Action element to trigger the batch job.
    1. In the Search Actions search box, find and select **Lsc4ce\_surveys\_\_Fetch\_Survey\_Response\_Offline\_Batch\_Job** of Sync Survey Response Offline Records batch job.
    2. Enter a label, an API name, and an optional description.
    3. Click **Save**, and name the flow.
6. Click **Activate**.
7. To test the flow, click **Debug**, and then click **Run**.

After the flow runs, verify that the synchronization was successful.

- Verify that SurveyResponse and SurveyQuestionResponse records are created.
- Verify that the status of the SurveyResponseOffline record is CompletedAndMigrated.
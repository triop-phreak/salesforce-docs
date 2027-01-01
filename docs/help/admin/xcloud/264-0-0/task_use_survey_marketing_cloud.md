---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 19cfce9c7c7227fe409d36803c2164626af34d6a6df5238f9a8390cdce56bc84
title: Send Surveys During a Marketing Campaign
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/task_use_survey_marketing_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.task_use_survey_marketing_cloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0f60cfda477fd3d5097837523588e691b16d6b8cd7115977aaa9dc8e55e82870
description: Use the Survey Invitation object in Journey Builder to send survey invitations as part of a marketing campaign.
products:
  - Feedback Management
  - Service Cloud
  - Cross Cloud
release: "264"
---
# Send Surveys During a Marketing Campaign

Use the Survey Invitation object in Journey Builder to send survey invitations as part of a marketing campaign.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d19571e36">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19571e36 ">To generate survey invitations:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19571e36 ">
              <ul>
                <li>
                  <a href="https://help.salesforce.com/s/articleView?id=xcloud.concept_create_send_permission.htm&amp;release=264.0.0&amp;type=5" title="Give your users the user and object permissions they need to create and send surveys.">Permissions to create surveys</a>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19571e36 ">To
              create and publish journeys:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19571e36 ">
              <ul>
                <li>General Access, View</li>

                <li>Automation Create, Edit</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

Make sure to select an Experience Cloud site in Survey Settings before creating a journey.

1. In Journey Builder, click **New Journey**, and then select **Create New Journey**.
2. Drag **Object Activity** onto the canvas, and click it.
3. Select the **Survey Invitation** object, and click **Next**.
4. Select **Create New**, and then click **Next**.
5. Define the Map Fields.
    - Can Respond Anonymously—If selected, Salesforce doesn't store the survey participant's name.
    - Can See Their Response—If selected, participants can see their responses after they submit the survey.
    - Let Guest Respond—If selected, survey participants don't have to be members of your org.
    - Name—The name of the survey that you want to invite participants to take.
    - Survey ID—The unique identifier for the survey that you're inviting participants to take.
    - Invitation Expires On—The date that the survey invitation expires.
    - Is Default—Makes the invitation the default invitation that’s sent for the survey.
    - Network ID—The unique identifier for the Experience Cloud site associated with the survey.
    - Owner ID—A unique identifier for the user who creates the invitation.
    - Participant ID—The unique identifier for the field you're using to send invitations.
    - Survey Email Branding ID—The unique identifier for the invitation's configuration settings.
6. Click **Next**, review your settings, name the activity, and click **Done**.
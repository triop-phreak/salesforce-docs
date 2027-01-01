---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c3ee8bc95d386a34258479ebcf02225bcfaf396dd7cfc1551db2aed67763a8d5
title: Insert Merge Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/task_merge_fields_insert.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.task_merge_fields_insert.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3163dd784c656690d224bc2e2ce0558daea1b02881c807e68509d1c220520593
description: After you configure the merge fields, insert them to personalize welcome messages, questions, and thank you messages for each participant.
products:
  - Feedback Management
  - Service Cloud
  - Cross Cloud
release: "264"
---
# Insert Merge Fields

After you configure the merge fields, insert them to personalize welcome messages, questions, and thank you messages for each participant.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small editions"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with the Feedback Management - Starter and Feedback Management - Growth licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d13730e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d13730e73 ">To insert merge fields:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13730e73 ">
              <ul>
                <li>
                  <a href="https://help.salesforce.com/s/articleView?id=xcloud.concept_create_send_permission.htm&amp;release=264.0.0&amp;type=5" title="Give your users the user and object permissions they need to create and send surveys.">Permissions to create surveys</a>
                </li>

                <li>Read permission on the fields that are inserted as merge fields</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. Open the survey.
2. Place the cursor where you want to insert a merge field and click **Insert Content**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/images/icon_note.png)
    
    Note You can insert merge fields in welcome messages, survey questions, and thank you messages.
3. Select the type of variable that you want to insert, and click **Next**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/images/icon_note.png)
    
    Note You can insert merge fields only using the variable types configured for this survey. Merge fields inserted on the thank you page can't be translated.
4. Select the merge field that you want to insert for each variable type.
    
    - Associated record: The value of the field in the record related to the invitation that the participant used to open the survey. If multiple records are associated with a survey invitation, the merge fields insert values from the most recently updated record.
    - Participant record: The value of the field in the participant's record.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/images/icon_note.png)
        
        Note
        
        - Participant record merge fields don't insert values from a participant's Experience Cloud site user record.
        - Participant record merge fields always insert values in authenticated surveys that are distributed to participants in your company.
        - Participant record merge fields insert values in authenticated or unauthenticated surveys that are distributed to participants outside your company only when you select **Unique link** for the survey invitation settings.
    - Org variable: The value of the company information.
    - Custom variable: The custom value.
    
    ![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/images/icon_warning.png)
    
    Warning If a user edits a merge field and removes a word or character, the merge field breaks and doesn't insert information in the survey.
5. Click **Insert**.

To insert merge fields in welcome message descriptions, question descriptions, answer choices, or thank you message descriptions, enter the merge fields manually. You can also insert merge fields in welcome messages, questions, or thank you messages, and then copy them.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/images/icon_note.png)

Note Merge fields that are inserted in the scale labels of a rating question don't insert information in the invitation email.
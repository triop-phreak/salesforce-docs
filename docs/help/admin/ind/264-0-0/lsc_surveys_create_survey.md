---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f5ba686cc97d2ed83108f008eeb67ee6926b89f958335334810c01e2978f7cfc
title: Create a Survey to Collect Feedback
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_surveys_create_survey.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_surveys_create_survey.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f56e8e85ffb5465962b95c8bf027dbc4b08e48432b482e68dcabdd7803ca01a8
description: Collect feedback and information from healthcare professionals.
products:
  - Life Sciences
release: "264"
---
# Create a Survey to Collect Feedback

Collect feedback and information from healthcare professionals.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d97977e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d97977e64 ">To create surveys:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d97977e64 ">Life Sciences Commercial Admin</td>

          </tr>
        </tbody>
      </table>

Here’s a video to help you get started.

If you aren’t able to watch the video in full screen mode, open it in a new tab: [![Watch video](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/play_btn.png)Create a Survey](https://salesforce.vidyard.com/watch/2eZzRqE1aZoJUmcPkzTZTi).

1. From the App Launcher, find and select **Surveys**.
2. Click **New**, and enter a name.
3. Select **Offline Mobile Survey**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
    
    Note Life Sciences Cloud supports only the Offline Mobile Survey type.
4. To use the survey as a template, select **Create survey as a template**, and then click **Continue**.
5. (Optional) Edit the survey’s Welcome page. To hide the welcome information, click the eye icon. The surveys welcome message appears only on the web.
6. In the survey builder, if you want your survey to have multiple pages, click **Add Page**.
7. To add a question to the page, click **Add Question**.
    1. Enter your question and, if necessary, a description.
    2. If you’ve selected the question type as Multiple Selection, Picklist, or Single Selection, enter a choice, and to add more choices, click **Add Choices**.
    3. If you’ve selected the question type as Rating, then select the type of rating.
        
        There are five rating types: Star, Static Emoji, Thumbs Up, Heart, and Dynamic Emoji (define the rating scale).
    4. If you’ve selected the question type as Short Text, then select the Response Validation Type: No Validation, Number, or Custom (enter the formula in the custom field).
    5. If you’ve selected the question type as Slider, enter a minimum value, interval, and a maximum value.
8. To reorder the questions, use the up and down arrows.
9. To change the question’s properties, click the ![Question property settings](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/lsc_gear.png) icon.
10. (Optional) Control which page a participant sees next. See [Show Survey Pages Based on Merge Fields](https://help.salesforce.com/s/articleView?id=xcloud.task_add_branching_logic_merge_fields.htm&type=5&language=en_US).
11. Add content to the survey’s Thank You page. The Thank You page appears only on the web.
12. To review the survey as you work on it, click **Preview**.
13. When you’re done, activate the survey.
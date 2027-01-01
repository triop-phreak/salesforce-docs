---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0e1fc594be44e865c43a91529d1fd30cefe57ba7db9489c805955520385187b2
title: Configure Activity Timeline Display Text
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_activity_timeline_configure_timeline_display_text.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_activity_timeline_configure_timeline_display_text.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ffd9d1161cd6524cae13030f3ec83f2718a2139c62963809b3b9782665dae322
description: Customize how activity headers and bodies appear in the Activity Timeline by mapping custom labels and fields to specific activity types and statuses.
products:
  - Life Sciences
release: "264"
---
# Configure Activity Timeline Display Text

Customize how activity headers and bodies appear in the Activity Timeline by mapping custom labels and fields to specific activity types and statuses.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d166701e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d166701e64 ">To access activity timeline settings</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d166701e64 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

Before you configure the display text, complete the steps in [Create Custom Labels for Activity Timeline](https://help.salesforce.com/s/articleView?id=ind.lsc_activity_timeline_create_custom_labels_for_timeline_text.htm&release=264.0.0&type=5 "Create custom labels to define the text displayed in activity headers, prefixes, and links across the Activity Timeline and Calendar views.").

1. From the App Launcher, find and select **Admin Console**.
2. Select **Activity Timeline**, and then select **Activity Timeline Display Text Settings**.
3. In Apply Settings To, select whether you want to apply the settings to all the profiles in your org or to a specific profile.
    1. To apply the settings to all the profiles in your org, select **Org Default**.
    2. To apply the settings to a specific profile in your org, select **Profile**.
4. Click **New**.
5. Enter a name.
6. In Activity Header Custom Label, enter the name of your activity header custom label.
7. (Optional) In Prefix Text for Body, enter the name of your prefix text for body custom label.
8. In Activity Type Object, enter the name of the object to customize.
9. (Optional) In Assessment Task Type to Exclude, enter the value of the task type field on the Assessment Task object to exclude the assessment task activities.
    
    This setting applies only to the Assessment Task activity type.
10. (Optional) In Field to Display in Header, enter the field API name of the selected object.
    
    This field is used in the parameters of the custom label created for the activity header. For more information, see [How Dynamic Text in Custom Labels Works](https://help.salesforce.com/s/articleView?id=ind.lsc_activity_timeline_how_dynamic_text_in_custom_labels_works.htm&language=en_US).
11. (Optional) In Link Text for Body, enter the name of your link text for body custom label .
    
    If this field is left blank, no link text is displayed, and users can’t navigate directly to the activity record from the timeline.
12. In Rolled-Up Activity Header Custom Label, enter the name of your rolled-up activity header custom label.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
    
    Note In the case of rolled-up activities, Rolled-Up Activity Header Custom Label takes precedence over Activity Header Custom Label.
13. In Status, enter the API names of the Status field values for the selected object to filter activities based on their status. For Visit, Inquiry, and Assessment Task objects, use the API names of the Status field values. For Life Sciences Email object, use the API value of Email Status field. For the predefined status values, see [Predefined Status Values](https://help.salesforce.com/s/articleView?id=ind.lsc_activity_timeline_configure_timeline_display_text.htm&release=264.0.0&type=5).
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
    
    Note Activities with status values not defined here won't appear in the activity timeline. To ensure all activities display correctly, create display text configurations for each status value.
14. (Optional) In Body Text Field, enter the field API name to be shown in the activity body. For more information, see [How Dynamic Text in Custom Labels Works](https://help.salesforce.com/s/articleView?id=ind.lsc_activity_timeline_how_dynamic_text_in_custom_labels_works.htm&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Predefined Activity Type Status Values">
        <caption>Predefined Activity Type Status Values</caption>
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d166701e262">Object</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d166701e265">Status Values (API Names)</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d166701e262 ">Visit</td>

            <td data-label="Status Values (API Names)" class="slds-cell-wrap" style="vertical-align:top;" headers="d166701e265 ">
              <ul>
                <li>Planned</li>

                <li>Completed</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d166701e262 ">Assessment Task</td>

            <td data-label="Status Values (API Names)" class="slds-cell-wrap" style="vertical-align:top;" headers="d166701e265 ">
              <ul>
                <li>InProgress</li>

                <li>Completed</li>

                <li>Skipped</li>

                <li>NotStarted</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d166701e262 ">Survey Response</td>

            <td data-label="Status Values (API Names)" class="slds-cell-wrap" style="vertical-align:top;" headers="d166701e265 ">
              <ul>
                <li>NotStarted</li>

                <li>Started</li>

                <li>Paused</li>

                <li>PartiallyCompleted</li>

                <li>Completed</li>

              </ul>
              <p style="margin-bottom:0;">Only Survey Response records with a Completed status are displayed on the timeline.
                The Status field can be left blank.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d166701e262 ">Inquiry</td>

            <td data-label="Status Values (API Names)" class="slds-cell-wrap" style="vertical-align:top;" headers="d166701e265 ">Use the picklist values configured in your org. For more information, see <a href="https://help.salesforce.com/s/articleView?id=ind.lsc_medical_inquiries_define_case_status.htm&amp;language=en_US" target="_blank">Define Statuses for Medical Inquiries</a>. </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d166701e262 ">Life Science Email</td>

            <td data-label="Status Values (API Names)" class="slds-cell-wrap" style="vertical-align:top;" headers="d166701e265 ">
              <ul>
                <li>Sent</li>

                <li>Opened</li>

                <li>Bounced</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

After you complete these configurations, generate the metadata cache to complete the setup.
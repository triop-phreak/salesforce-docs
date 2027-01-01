---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 75b32fb4c2fd5f79d957c2abdc29ae4ff892fc13dd79f8c19311d2929bab8be0
title: Set Up Engagement Channel
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/task_analytics_engagement_channel_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.task_analytics_engagement_channel_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 56417caa71966a952487426c3c3f63659a3f2091ce2600b538c433636309e641
description: To analyze a survey based on engagement channels, set up the engagement context for the survey. First, create a custom metadata type, add a custom field called Engagement Channel, and then select the new custom metadata type as the survey’s engagement context.
products:
  - Feedback Management
  - Service Cloud
  - Cross Cloud
release: "264"
---
# Set Up Engagement Channel

To analyze a survey based on engagement channels, set up the engagement context for the survey. First, create a custom metadata type, add a custom field called Engagement Channel, and then select the new custom metadata type as the survey’s engagement context.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an extra charge in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions where Salesforce Surveys is enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d23125e61">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23125e61 ">To create a custom metadata type:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23125e61 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23125e61 ">To change a survey’s default settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23125e61 ">
              <a href="https://help.salesforce.com/articleView?id=xcloud.concept_create_send_permission.htm&amp;type=5&amp;language=en_US" target="_blank">Profile that allows the user to create and send
                surveys</a>
            </td>

          </tr>
        </tbody>
      </table>

1. Create a custom metadata type called Engagement Key.
    1. From Setup, in the Quick Find box, enter Custom Metadata Types, and then click **Custom Metadata Types**.
    2. Click **New Custom Metadata Type**.
    3. For Label, enter Engagement Key.
    4. For Plural Label, enter Engagement Keys.
    5. Save your changes.
2. Add a custom field called Engagement Channel.
    1. In the Custom Fields section of the Engagement Key page, click **New**.
    2. Select **Picklist**, then click **Next**.
    3. For Field Label, enter Engagement Channel.
    4. In the text box, enter the names of channels that your business supports. Enter each value in a new line.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/images/icon_note.png)
        
        Note If you want to use channel names dynamically from another object, leave the text box empty
    5. Click **Next**.
    6. Save your changes.
3. In the survey’s default settings, select Engagement Key as the engagement context custom metadata type.
    1. Open the latest version of the survey you want to configure.
    2. Click ![More options](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/feedback_management/images/survey_builder_menu.png).
    3. Select **Default Settings**.
    4. From the Content picklist, select the survey question.
    5. From the Email Templates picklist, select the email template.
    6. From the Engagement Context Custom Metadata Type picklist, select **Engagement Channel**.
    7. Save your changes and activate the survey.
4. Set up the Survey Invitation Engagement Context.
    1. From Setup, in the Quick Find box, enter Customer Lifecycle Maps, and then click **Customer Lifecycle Maps**.
    2. Go to the customer lifecycle map that contains the stage you want to associate the engagement context with.
    3. Select the stage and click **Add Question**.
    4. Select the survey and the question for the stage.
    5. Click ![Downward-pointing arrow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/resources-global/_corporate/images/dropdown.png), and then select **Invitation Rules**.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/images/icon_note.png)
        
        Note If Invitation Rules is disabled, refresh the page and try again.
    6. In the **Configure a survey trigger** window, [define the required settings](https://help.salesforce.com/s/articleView?id=xcloud.task_target_specific_participants_using_rules.htm&release=264.0.0&type=5 "Survey Invitation Rules allow you to send rule-based surveys when a record is created or updated for a Survey Subject supported object. Add a customer engagement context to the rule to collect information about the groups that are targeted.") that determine when the survey is sent.
    7. Add the survey invitation engagement context.
        
        1. For Context Type, select **Engagement Channel**.
        2. For Data Type, select **Picklist** to use a static value. Or select **Lookup** to use values from another object.
        3. For Context Value, select a channel.
    8. Save and activate the trigger.
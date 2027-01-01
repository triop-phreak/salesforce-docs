---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c7c6baa4d05e2733a3716e95a8378328cbac0721e745669e96aa3d92078cfe68
title: Generate Engagement Scores in Loyalty Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/loyalty_tableau_next_generate_engagement_scores.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.loyalty_tableau_next_generate_engagement_scores.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 348785a3a7a25c857d43e86a722f827deaed7960ca3a137b10ce38c6c06fdccc
description: Create a Scoring Framework template configuration to generate engagement scores for your loyalty program members. The score represents the predicted likelihood that a member remains active, on a scale from 0 to 100. A high score indicates that the member is likely to remain active, whereas a low score indicates a risk of inactivity.
products:
  - Loyalty Management
release: "264"
---
# Generate Engagement Scores in Loyalty Management

Create a Scoring Framework template configuration to generate engagement scores for your loyalty program members. The score represents the predicted likelihood that a member remains active, on a scale from 0 to 100. A high score indicates that the member is likely to remain active, whereas a low score indicates a risk of inactivity.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Loyalty Management and Data Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d70278e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d70278e74 ">To create a Scoring Framework predictive template configuration:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d70278e74 ">Data Cloud Architect permission set AND Scoring Framework Admin permission set</td>

          </tr>
        </tbody>
      </table>

Before you generate engagement scores, complete the setup.

1. From Setup, use the Quick Find box to find and select **Scoring Framework**.
2. Click **New Template Configuration**.
3. Configure the new template.
    1. For Template Configuration Type, select **Loyalty Member Engagement Prediction**.
    2. Enter a name for the template configuration.
    3. Select **Train and Deploy** to train a model and generate predictions in one run.
    4. Click **Save & Continue**.
        
        The Set Up Configuration page opens.
4. Complete the template configuration setup.
    1. Set up data for training and scoring.
    2. If necessary, select additional features.
    3. If necessary, configure debug settings.
        
        For a full option-by-option breakdown, including recommendations and caveats, see [Training and Scoring Options for Engagement Prediction](https://help.salesforce.com/s/articleView?id=xcloud.loyalty_tableau_next_training_and_scoring_options.htm&release=264.0.0&type=5 "When creating a Scoring Framework template configuration for calculating engagement scores, configure options to set up data, define model parameters, and configure debug settings.").
5. Save the template configuration.
6. Activate the template configuration to start training and scoring.

After you activate the template configuration, use [App Hub](https://help.salesforce.com/s/articleView?id=analytics.tua_manage_monitor_apps.htm&type=5&language=en_US) or [App Install History](https://help.salesforce.com/s/articleView?id=analytics.bi_monitor_app_install.htm&type=5&language=en_US) to monitor the status. We recommend that you use App Hub because it shows detailed backend status messages and logs.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_note.png)

Note If activation remains on the DataTransformRefresh step for more than 15 minutes, open the scoring batch data transform and click Update Status from the dropdown menu.

For a list of what gets created, see [What Happens When Engagement Prediction Activation is Complete](https://help.salesforce.com/s/articleView?id=xcloud.loyalty_tableau_next_engagement_prediction_activation.htm&release=264.0.0&type=5 "When the Scoring Framework template configuration is complete, Scoring Framework creates the resources used to generate and store engagement predictions.").

If you have Tableau Next licenses that provide access to the Tableau Next workspace, we recommend renaming the dashboard to make it easier to find when adding it to a page. See [Tableau Next Workspaces](https://help.salesforce.com/s/articleView?id=analytics.tua_workspace.htm&type=5&language=en_US).

Based on your business needs, set up a schedule for the scoring batch data transform so scores reflect the most recent data. See [Schedule a Batch Data Transform](https://help.salesforce.com/s/articleView?id=analytics.tua_data_transform_schedule.htm&type=5&language=en_US).

- **[Training and Scoring Options for Engagement Prediction](https://help.salesforce.com/s/articleView?id=xcloud.loyalty_tableau_next_training_and_scoring_options.htm&release=264.0.0&type=5)**  
    When creating a Scoring Framework template configuration for calculating engagement scores, configure options to set up data, define model parameters, and configure debug settings.
- **[What Happens When Engagement Prediction Activation is Complete](https://help.salesforce.com/s/articleView?id=xcloud.loyalty_tableau_next_engagement_prediction_activation.htm&release=264.0.0&type=5)**  
    When the Scoring Framework template configuration is complete, Scoring Framework creates the resources used to generate and store engagement predictions.
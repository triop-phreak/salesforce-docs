---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7c50f61912c0fa5e9f606e2ef06c20d4bb1803c39fae281ad14a70fc26684fa2
title: Generate Personalized Promotion Targets by Using Predictive AI
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/loyalty_generate_personalized_promotion_targets.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.loyalty_generate_personalized_promotion_targets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b0271576958c608d07cbbe026123bb5a3bcd11da899d02c6e4bbc0e65503632f
description: Create a Scoring Framework template configuration to generate personalized targets for your loyalty program members.
products:
  - Loyalty Management
release: "264"
---
# Generate Personalized Promotion Targets by Using Predictive AI

Create a Scoring Framework template configuration to generate personalized targets for your loyalty program members.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Loyalty Management and Data Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d63907e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d63907e72 ">To create a Scoring Framework predictive template configuration:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d63907e72 ">Data Cloud Architect permission set AND Scoring Framework Admin permission
              set</td>

          </tr>
        </tbody>
      </table>

Before you generate targets:

- [Complete the prerequisite setup](https://help.salesforce.com/s/articleView?id=xcloud.loyalty_set_up_personalized_promotion_target_generation.htm&release=264.0.0&type=5 "Enable Scoring Framework and configure the required permissions and data settings before generating personalized promotion targets by using Predictive AI in Salesforce.").
- Verify that no previous template configuration creation process is running. If a previous instance is running, creating the new template configuration fails.

To generate targets, perform these steps.

1. From Setup, use the Quick Find box to find and select **Scoring Framework**.
2. Click **New Template Configuration**.
3. Configure the new template.
    1. For Template Configuration Type, select **Generate Personalized Promotion Targets**.
    2. Enter a name for the template configuration.
        
        The name must be 13 characters or fewer.
    3. Select **Train and Deploy** to train a model and generate predictions in one run.
    4. Click **Save & Continue**.
        
        The Set Up Configuration page opens.
4. Complete the template configuration setup.
    1. Set up data for training and scoring.
    2. If necessary, define a target variable, select features, and scoring thresholds.
    3. If necessary, configure debug settings.
        
        For a full option-by-option breakdown, including recommendations and caveats, see [Set Up Data for Training and Scoring Options for Personalized Promotions](https://help.salesforce.com/s/articleView?id=xcloud.loyalty_personalized_promotions_scoring_options.htm&release=264.0.0&type=5 "Reference the configuration options for setting up data, defining model parameters, and configuring debug settings when creating a Scoring Framework template configuration for Personalized Promotions.").
5. Save the template configuration.
6. Activate the template configuration to start training and scoring.

After you activate the template configuration, use [App Hub](https://help.salesforce.com/s/articleView?id=analytics.tua_manage_monitor_apps.htm&type=5&language=en_US) or [App Install History](https://help.salesforce.com/s/articleView?id=analytics.bi_monitor_app_install.htm&type=5&language=en_US) to monitor progress. We recommend that you use App Hub because it shows detailed backend status messages and logs.

For a list of what gets created, see [What Happens When Personalized Promotion Template Activation is Complete](https://help.salesforce.com/s/articleView?id=xcloud.loyalty_template_configuration_activation_outcomes.htm&release=264.0.0&type=5 "When the Scoring Framework template configuration is complete, Scoring Framework creates the resources used to generate and store personalized promotion targets.").

If you need predictions for new customers, rerun your scoring batch data transform regularly to ensure coverage at enrollment. For large datasets, segment members by enrollment date and run predictions for each segment.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_note.png)

Note If activation remains on the DataTransformRefresh step for more than 15 minutes, open the scoring batch data transform and click Update Status from the dropdown menu.
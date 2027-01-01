---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 53cc4bba92f0378a39f8bdc6246cbaf2b1216787b49198282b29b6358359aa44
title: Customize the Training and Scoring Data Transforms Used for Collections Risk Score Predictions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/collections_risk_score_customize_data_transform.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.collections_risk_score_customize_data_transform.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ba98c0fbf1d34cef25624ab101763f7d66816b3b4296efdc30fa7bc8975adb49
description: Customize the assets of the Tableau Next app that are created for predicting Collections risk scores according to your business requirements.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Customize the Training and Scoring Data Transforms Used for Collections Risk Score Predictions

Customize the assets of the Tableau Next app that are created for predicting Collections risk scores according to your business requirements.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <a href="https://help.salesforce.com/s/articleView?id=ind.collections_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products, editions, and permissions for Collections. Then learn how your product handles permissions and how to assign them.">View product and edition availability.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d12620e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d12620e68 ">To customize the Tableau Next app assets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d12620e68 ">Data Cloud Admin</td>

          </tr>
        </tbody>
      </table>

Customize the training data transform according to your business requirements, and then run the predictive AI model. Use training metrics to evaluate the model’s performance, and determine whether it’s ready to activate. Training metrics provide information about how effectively the model understands patterns and relationships within the training data, and indicate its predictive efficacy. Do this iteratively until you achieve the required results. Customize the scoring batch data transform according to the changes that you have made to the training batch data transform. Run the scoring data transform to predict risk scores for the new collection plans.

1. [View and edit the training batch data transform](https://help.salesforce.com/s/articleView?id=data.c360_a_batch_transform_edit.htm&language=en_US), which is included in the Tableau Next app that is installed and configured for consolidating training data. The name of the training batch data transform is in the format, <App name> Training BDT. For example, if your app name Collections, the training batch data transform name is, Collections Training BDT.
2. [Run the training batch data transform](https://help.salesforce.com/s/articleView?id=data.c360_a_batch_transform_run.htm&language=en_US) that you customized earlier.
3. [Check batch data transform status](https://help.salesforce.com/s/articleView?id=data.c360_a_batch_transform_status.htm&language=en_US).
4. [Retrain the model in Einstein Studio](https://help.salesforce.com/s/articleView?id=data.c360_a_ai_create_connect_activate_models.htm&language=en_US) by using the modified training data.
5. [Evaluate the model’s quality](https://help.salesforce.com/s/articleView?id=data.c360_a_ai_ec_evaluate_model_quality.htm&language=en_US) and determine whether it’s ready to activate by using the training metrics.
6. [Edit the model if required](https://help.salesforce.com/s/articleView?id=data.c360_a_ai_mm_manage_models.htm&language=en_US).
7. Repeat steps 1 through 6 until you achieve the required results.
    
    Model quality is a critical success factor in predictive AI solutions. [Einstein Studio supports continuous, iterative improvement for predictive models.](https://help.salesforce.com/s/articleView?id=data.c360_a_ai_predictive_model_quality.htm&language=en_US)
8. [Activate the model](https://help.salesforce.com/s/articleView?id=data.c360_a_ai_mm_activate_models.htm&language=en_US).
9. [View and edit the scoring batch data transform](https://help.salesforce.com/s/articleView?id=data.c360_a_batch_transform_edit.htm&language=en_US), which is included in the Tableau Next app that is installed and configured for predicting risk scores. The name of the scoring batch data transform is in the format, <App name> Scoring BDT. For example, if your app name Collections, the scoring batch data transform name is, Collections Scoring BDT.
10. [Run the scoring batch data transform](https://help.salesforce.com/s/articleView?id=data.c360_a_batch_transform_run.htm&language=en_US) that you customized earlier.
11. [Check batch data transform status](https://help.salesforce.com/s/articleView?id=data.c360_a_batch_transform_status.htm&language=en_US).
12. To make sure that any recent updates to collection plans are accounted for, and the most up-to-date risk score data is available for collection plans, [schedule the scoring batch data transform](https://help.salesforce.com/s/articleView?id=data.c360_a_batch_transform_schedule.htm&language=en_US) according to your business requirements.
13. To make sure that the training data is periodically calibrated, [schedule the training batch data transform](https://help.salesforce.com/s/articleView?id=data.c360_a_batch_transform_schedule.htm&language=en_US) to run a few times a year, according to your business requirements.

#### See Also

- [Batch Data Transforms](https://help.salesforce.com/s/articleView?id=data.c360_a_batch_transform_overview.htm&language=en_US)
- [Einstein Predictive AI](https://help.salesforce.com/s/articleView?id=data.c360_a_ai_predictive.htm&language=en_US)
- [Create, Connect, and Activate Models](https://help.salesforce.com/s/articleView?id=data.c360_a_ai_create_connect_activate_models.htm&language=en_US)
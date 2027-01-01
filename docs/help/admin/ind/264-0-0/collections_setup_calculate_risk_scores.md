---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: df6f7b3c6317614521c473ff104278ad1211156ae31e6254c95e30a47dc6629d
title: Install and Configure the Tableau Next App for Collections Risk Score Predictions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/collections_setup_calculate_risk_scores.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.collections_setup_calculate_risk_scores.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5dcf6eca0dfa88d864a795c7deb6a7da924da605d60390d14534b99deb51b6cd
description: Use the prebuilt Scoring Framework configuration template type, Collections Risk Score to install and configure a Tableau Next app. This app creates and trains the Einstein Predictive AI model, which can predict risk scores for collections.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Install and Configure the Tableau Next App for Collections Risk Score Predictions

Use the prebuilt Scoring Framework configuration template type, Collections Risk Score to install and configure a Tableau Next app. This app creates and trains the Einstein Predictive AI model, which can predict risk scores for collections.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <a href="https://help.salesforce.com/s/articleView?id=ind.collections_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products, editions, and permissions for Collections. Then learn how your product handles permissions and how to assign them.">View product and edition availability.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d15908e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d15908e68 ">To create and configure Tableau Next app:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d15908e68 ">
              <p>AI Accelerator User</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Einstein for Financial Services</p>
            </td>

          </tr>
        </tbody>
      </table>

**Explore and Learn**

Watch this video to understand how you can use the Tableau Next App for Collections Risk Score Predictions.

If you aren’t able to watch the video in full screen, open the video in a new tab: [![Watch video](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-collections-264-0-0-production-enus/c873fa26-14f1-4013-9662-5777288f330f/financial_services/images/play_btn.png)Predictive Risk Scoring for Collections](https://salesforce.vidyard.com/watch/9HWcFMbs3Ec2kYE2TiwX87).

1. [Enable Scoring Framework, and assign users the necessary permission sets and object access](https://help.salesforce.com/s/articleView?id=ind.set_up_scoring_framework.htm&language=en_US).
2. From Setup, in the Quick Find box, enter Industries Cloud Einstein, and then select **Scoring Framework**.
3. Click **New Template Configuration**.
4. Select **Collections Risk Scoring** as the template configuration type.
5. Enter a label for the Tableau Next App to be created.
    
    Make sure that the label length doesn't exceed 20 characters.
6. Select **Train and deploy**.
7. Enter a description, and click **Save and Continue.**
8. To select a data space:
    1. Click **Set Up**.
    2. Select the [custom data space](https://help.salesforce.com/s/articleView?id=data.c360_a_data_spaces_create.htm&language=en_US) that you created earlier for Collections data, and click **Save & Continue**.
9. To select a Data Model Object for training and scoring:
    1. Click **Set Up**.
    2. Select **Collection Plan (STANDARD)**, and click **Save & Continue**.
10. To consider financial account, financial account balance, and related data in Data 360, include financial accounts assets.
    1. Click **Set Up**.
    2. Select **Yes**, and click **Save & Continue**.
11. To consider party financial assets data in Data 360, include party financial assets.
    1. Click **Set Up**.
    2. Select **Yes**, and click **Save & Continue**.
12. To set the training filter duration, specify a time period in months. The predictive AI model is trained using historical data from the present back to that specified time period. For example, if you set the time period as 12 months, the predictive AI model is trained by using the past year's data.
    1. Click **Set Up**.
    2. Select the time period in months, and click **Save & Continue**.
13. To set the threshold for collection recovery, specify a time period in days. The collection plans that are still in progress are considered as not recoverable, if their corresponding days past due is more than this threshold value.
    1. Click **Set Up**.
    2. Select the time period in days, and click **Save & Continue**.
14. Set the threshold for days past due. Only records with a minimum of this specified days past due are considered for training the model. This applies only to collection plans that are currently in progress.
    1. Click **Set Up**.
    2. Select the threshold in days, and click **Save & Continue**.
15. To define conditions to filter training and scoring data:
    1. Click **Set Up**.
    2. If you plan to specify different filtering conditions for training and scoring data, turn on Configure Different Training and Scoring Conditions.
    3. Specify the filter conditions, and click **Save & Continue**.
16. To select the input features that are used for training the predictive AI model:
    
    1. Click **Set Up**.
    2. Select input features from a predefined set of fields or a set of Collection Plan DMO fields, or both, and click **Save & Continue**.
    
    To [select features](https://help.salesforce.com/s/articleView?id=ind.collections_risk_score_feature_reference.htm&language=en_US) that best fit your business requirements, review the set of input features.
17. To set up debug configuration, click **Set Up**.
    
    If you enable Save Assets, any successfully installed assets are saved even if the overall installation fails. Otherwise, a failed installation is reverted completely.
18. Review the template configuration summary, and activate it.
    
    The Tableau Next app is created, and you can see the newly created app on the Scoring Framework page. If the app is installed successfully, the status of the app is shown as Active. To view the predictive AI model, open the app that is created. If the app installation fails, go to App Install History in Setup, and review the failure.

- **[Overview of Features and Assets of Tableau Next App for Collections](https://help.salesforce.com/s/articleView?id=ind.collections_risk_score_feature_reference.htm&release=264.0.0&type=5)**  
    Review these input features and assets that are used when installing and configuring the Tableau Next app for Collections by using the Scoring Framework configuration template type, Collections Risk Score.

#### See Also

- [Scoring Framework](https://help.salesforce.com/s/articleView?id=ind.scoring_framework.htm&language=en_US)
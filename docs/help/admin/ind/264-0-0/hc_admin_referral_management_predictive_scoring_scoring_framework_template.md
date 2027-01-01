---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 15037428dc03530d3b7bd78723230f5cc3ecc3ddfce9b94da59bae19a9b87007
title: Install the Predictive Analytics for Clinical Service Requests Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_referral_management_predictive_scoring_scoring_framework_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_referral_management_predictive_scoring_scoring_framework_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d413ecd992ed5e598464e3ed3ada33390cd780bf17d4424faa39b8d2883f9eb8
description: To train a model and calculate a score for each clinical service request, install the scoring template in the Scoring Framework and set its parameters.
products:
  - Health
release: "264"
---
# Install the Predictive Analytics for Clinical Service Requests Template

To train a model and calculate a score for each clinical service request, install the scoring template in the Scoring Framework and set its parameters.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">Available in: Lightning Experience</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions
              with Health Cloud and Data 360</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d187262e79">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d187262e79 ">To install and manage Scoring Framework templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d187262e79 ">
              <p>Customize Application</p>
              <p>Modify All Data</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Scoring Framework Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

## Before You Begin

Deploy the data kit and confirm that the `ClinicalServiceRequest` DMO contains at least 400 records. See [Install the Health Cloud Scoring Data Kit](https://help.salesforce.com/s/articleView?id=ind.hc_admin_referral_management_predictive_scoring_data_kit.htm&release=264.0.0&type=5 "To give the scoring model the clinical service request data it reads, deploy the Health Cloud Scoring data kit in Data Cloud.").

## Start the Installation

1. From Setup, in the Quick Find box, enter Industries Cloud Einstein, and then select **Scoring Framework**.
2. On the New Template Configuration card, select **+**.
3. Select the Predictive Analytics for Clinical Service Requests template configuration type.
4. Enter a unique label for the template configuration. The API name of the template configuration is autopopulated based on the label and can’t be edited.
5. Select Train and deploy, and then select **Save & Continue**.

The template configuration guided setup opens. Every parameter has a default value, so you can keep the defaults and change only the parameters that apply to your org.

## Configure the Template

To control which data the model reads and which features it uses, use the guided setup to configure each parameter of the template.

1. Optional: In the Select Data Space (Optional) step, enter the Data 360 data space that the model reads and writes to. The default is `default`. Use the same data space that you used for the data kit.
2. In the Select a Data Model Object (DMO) for Training and Scoring step, select Clinical Service Request (STANDARD).
3. In the Filter Your Training and Scoring DMO (Optional) step, create any custom filters your predictive model needs. To limit which requests the data transforms read, enter a SQL expression in as a custom filter. The filters apply to the clinical service request source. If you don’t add custom filters, the model scores all requests.
    
    - **Custom Filter logic**: Applies to both the training and scoring transforms.
    - **Custom Filter logic (Training)**: Applies to the training transform only.
    - **Custom Filter logic (Scoring)**: Applies to the scoring transform only.
4. In the Select Features (optional) step, choose which features the model includes.
    
     
    | Feature | Notes |
    | --- | --- |
    | Include Clinical Service Request Type | Used as a feature to train the predictive model. |
    | Include Has Diagnostic Summary | A flag for whether the Clinical Service Request links to a Diagnostic Summary. Populates from the request's own lookup, so it adds a signal even when Diagnostic Summary data is absent. |
    | Include Has Patient Health Condition | A flag for whether the Clinical Service Request links to a Patient Health Condition. Populates from the request's own lookup, so it adds a signal even when Patient Health Condition data is absent. |
    | Include Diagnostic Summary Category | Requires mapped Diagnostic Summary data. Otherwise the feature is empty. |
    | Include Patient Health Condition Severity | Requires mapped Health Condition data. Otherwise the feature is empty. |
    
    To control which signals the model can use, turn each feature on or off. The model always includes priority and request age.
5. Optional: To keep the assets that Data 360 creates before a failed installation, turn on **Save Assets**.
    
    The default is off, which rolls back a failed installation and leaves nothing behind. When on, the installation keeps the two batch data transforms, the model definition, and related metadata, so you can see how far the installation got. Use this option to troubleshoot repeated failures, often when Salesforce Support asks for it. It doesn't affect successful installations.
6. Select Activate and confirm that the template reaches Active status.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_tip.png)
    
    Tip If the template stays in Activating, the issue might be that the training label contains only one value. See [Predictive Scoring for Referral Management Troubleshooting](https://help.salesforce.com/s/articleView?id=ind.hc_admin_referral_management_predictive_scoring_troubleshooting.htm&release=264.0.0&type=5 "To fix a setup problem, find the installation phase that failed, and then apply the matching resolution.").
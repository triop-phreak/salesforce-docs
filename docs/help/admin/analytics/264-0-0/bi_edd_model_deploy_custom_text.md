---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6e3859b40ce2155519b19a86b40b7eeb5bc1edd7c0590357fd09621d22a94511
title: Customize Prediction Text
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_edd_model_deploy_custom_text.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_edd_model_deploy_custom_text.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 47df2c9d1c1e2ed95c29fcc3cef84eece4a4e35a1e3062f59c5b5d3e62cd118e
description: Provide custom text for variables that appear as top predictors or suggested improvements on your Salesforce records to make them easier to understand. For example, you can have Einstein explain that a top predictor for time in the sales cycle is “Repeat Purchase” instead of “Previous Closed Won Opportunity Match is True.” You can also have Einstein suggest to “Schedule a meeting” instead of “Set Last Customer Meeting More than 30 days to False.” Your custom text for top predictors and suggested improvements is configured in the model.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Customize Prediction Text

Provide custom text for variables that appear as top predictors or suggested improvements on your Salesforce records to make them easier to understand. For example, you can have Einstein explain that a top predictor for time in the sales cycle is “Repeat Purchase” instead of “Previous Closed Won Opportunity Match is True.” You can also have Einstein suggest to “Schedule a meeting” instead of “Set Last Customer Meeting More than 30 days to False.” Your custom text for top predictors and suggested improvements is configured in the model.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note Einstein Discovery stories are now models. We wish we could snap our fingers to update the name everywhere, but you can expect to see the previous name in a few places until we replace it.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note

- Custom text isn’t localized to other languages. The custom text is displayed exactly as it’s specified.
- Other customizations to the Einstein Predictions component are available in the Lightning App Builder. To learn more, see [Get Predictions on Lightning Pages](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_einstein_predictions_lightning.htm&release=264.0.0&type=5 "After a model is deployed, you can use it to display predictions and improvements for a standard or custom object on a Lightning Experience record page.")

![Customize predictions window with numbered steps](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_edd_customize_predictions3.png)

1. In Customize Predictions, click **Customize**.
    1. During model deployment, use the customize predictions step.
        
        ![Customize Predictions step in deployment wizard flow with Customize option selected](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_edd_customize_predictions1.png)
    2. For deployed models, go to Model Manager to edit the model settings for Prediction Customization. See [Edit Model Settings](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_model_manager_model_edit.htm&release=264.0.0&type=5 "You can update model settings that were previously set during model deployment.").
        
        ![Model manager with arrow from edit sidebar to open Customize Predictions window](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_edd_customize_predictions2.png)
2. Select a variable.
    1. Use Suggested Improvements to customize the text shown when Einstein recommends taking an action to improve the outcome. Only variables selected as actionable during the previous deployment step can be selected.
        
        ![Model manager with arrow from edit sidebar to open Customize Predictions window](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_edd_customize_predictions_improvements.png)
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)
        
        Note Custom text for Suggested Improvements is available for binary classification and regression models. It isn’t available for multiclass classification models.
    2. Use Top Predictors to customize the text shown when Einstein explains the factors that contributed the most to the predicted outcome value.
        
        ![Model manager with arrow from edit sidebar to open Customize Predictions window](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_edd_customize_predictions_predictors.png)
3. Configure custom text.
    1. In **Suggested Value**, select a value from the variable.
    2. Use **Customization** to select a customization option.
        
         
        | Customization Option | Description |
        | --- | --- |
        | **Don’t show** | No text is displayed. Use this option when you want to hide this value. |
        | **Customize text** | Displays the specified custom text. Use this option when you want to control how the value appears when it’s a top predictor or suggested improvement. |
    3. Enter the custom text.
        
        - For variables with text values, define custom text for individual values.
            
            ![Specifying custom text for improvements](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_edd_model_deploy_variables_custom_text.png)
            
            - For example, for a Service Plan variable, you can define one message for “Trial and “Basic” (“Upgrade to Premium Plan”), and another for “None” (”Sign Up for a Service Plan”).
            - The **Remaining Values** option applies to any text value other than values customized previously.
        - For variables with numeric values, define custom text for suggested changes to the value.
            
            ![Specifying custom text for increasing or decreasing a numeric variable](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_edd_model_deploy_variables_custom_numeric.png)
        - - For example, for a Count of Activities variable, you can define a message to “Increase” (Add to Call List), and another to “Decrease” (”Don’t Disturb”).
        - You can include placeholders inside the custom text.
            
            <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                      <colgroup>
                        <col style="width:50%">
                        <col style="width:50%">
                      </colgroup>
                      <thead class="slds-text-title_caps ">
                        <tr class="">
                          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27981e263">Placeholder</th>
                          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27981e265">Description</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr class="">
                          <td data-label="Placeholder" class="slds-cell-wrap" style="vertical-align:top;" headers="d27981e263 "><samp class="parmname">[field_name]</samp></td>
                          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27981e265 ">Variable name.</td>
                        </tr>
                        <tr class="">
                          <td data-label="Placeholder" class="slds-cell-wrap" style="vertical-align:top;" headers="d27981e263 "><samp class="parmname">[value]</samp></td>
                          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27981e265 ">Suggested value or range.</td>
                        </tr>
                        <tr class="">
                          <td data-label="Placeholder" class="slds-cell-wrap" style="vertical-align:top;" headers="d27981e263 ">
                            <p>For numbers:</p>
                            <div>
                              <ul>
                                <li><samp class="parmname">[diff]</samp></li>
                              </ul>
                            </div>
                          </td>
                          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27981e265 ">
                            <ul>
                              <li>Difference between the current value and the suggested value or
                                range.</li>
                            </ul>
                          </td>
                        </tr>
                        <tr class="">
                          <td data-label="Placeholder" class="slds-cell-wrap" style="vertical-align:top;" headers="d27981e263 ">
                            <p>For bucketed numbers:</p>
                            <ul>
                              <li><samp class="parmname">[value_high]</samp></li>
                              <li><samp class="parmname">[value_low]</samp></li>
                              <li><samp class="parmname">[max_diff]</samp></li>
                              <li><samp class="parmname">[min_diff]</samp></li>
                            </ul>
                          </td>
                          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27981e265 ">
                            <ul>
                              <li>Top of the suggested range.</li>
                              <li>Bottom of the suggested range.</li>
                              <li>Difference between <samp class="parmname">[value_high]</samp> and the
                                current value.</li>
                              <li>Difference between <samp class="parmname">[value_low]</samp> and the
                                current value.</li>
                            </ul>
                          </td>
                        </tr>
                      </tbody>
                    </table>
4. Optionally, click **Add Value** to customize text for another value in the variable. Text can be customized for one, or all, values in the variable.
5. Click **Save**.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_example.png)

Example

Recommendations from Einstein that use labels from the dataset can be difficult to understand (1). Customizing the text Einstein displays can make it easier to understand (2).

![Einstein Prediction component with and without custom text](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_edd_model_deploy_custom_text_example.png)
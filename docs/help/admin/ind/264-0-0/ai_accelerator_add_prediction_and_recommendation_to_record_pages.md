---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ccc93ffd38074ab66212e897ae63c45284423c290d71956b1e5eb828542545d3
title: Show AI Accelerator Predictions and NBA Recommendations on Lightning Experience Record Pages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/ai_accelerator_add_prediction_and_recommendation_to_record_pages.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.ai_accelerator_add_prediction_and_recommendation_to_record_pages.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 230251e719ed4a2d48b9ec7fc8771990dc086a98d46fef3ccf6a38e18ed721a6
description: Use predictions that the machine learning model generates for your use case to get Einstein Next Best Action (NBA) recommendations. Show these predictions and NBA recommendations in one view on a Lightning Experience record page by adding the AI Accelerator—Einstein Predictions & Recommendations component to the page.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Show AI Accelerator Predictions and NBA Recommendations on Lightning Experience Record Pages

Use predictions that the machine learning model generates for your use case to get Einstein Next Best Action (NBA) recommendations. Show these predictions and NBA recommendations in one view on a Lightning Experience record page by adding the AI Accelerator—Einstein Predictions & Recommendations component to the page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d3574e57">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3574e57 ">To create and save pages in Lightning App Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3574e57 ">Customize Applicatiom</td>

          </tr>
        </tbody>
      </table>

Before you add the AI Accelerator—Einstein Predictions & Recommendations component to a page, find the feature data type specified on the AI Accelerator Setup page.

1. Open a record page of the primary response object selected in the AI Accelerator Setup page.
2. Click ![Setup icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-ai_accelerator_scoring_framework-264-0-0-production-enus/a43dc7e1-e5bb-4342-af91-56810f70c4d4/ai_accelerator_scoring_framework/images/ai_accelerator_gear_icon.png), and then select **Edit Page**.
3. In Lightning App Builder, drag the AI Accelerator—Einstein Predictions & Recommendations component onto your preferred location on the page.
4. In the component’s configuration panel, select a card.
    
    You can show either predictions or NBA recommendations, or both.
5. If you select Einstein Predictions & NBA Recommendations or Einstein Predictions as the card to show, perform these steps in the Einstein Predictions section of the component’s configuration panel:
    1. In the Use Case Definition field, select the use case whose predictions you want to embed in the page.
    2. In the Prediction field, select the model that you configured for your use case in the AI Accelerator Setup page.
        
        If you configured multiple models for your use case, select the model that best suits your requirements.
    3. For the model to use features available in the specified record ID, select **Disable feature extraction**.
    4. If you want to use computed features, select the ID of a feature extractor.
        
        ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-ai_accelerator_scoring_framework-264-0-0-production-enus/a43dc7e1-e5bb-4342-af91-56810f70c4d4/images/icon_important.png)
        
        Important To use the default feature extractor or the feature extractor in the use case configuration file, leave the Feature Extractor field blank.
    5. Select a feature data type.
        
        - If the feature data type on the AI Accelerator Setup page is Real-Time Input or Batch Input, select Actual Feature Data.
        - If the feature data type on the AI Accelerator Setup page is Sample Input, select Sample Feature Data.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-ai_accelerator_scoring_framework-264-0-0-production-enus/a43dc7e1-e5bb-4342-af91-56810f70c4d4/images/icon_note.png)
        
        Note If Disable feature extraction is selected, the feature data type isn’t considered.
    6. Configure these settings as necessary.
        
        <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <colgroup>
                  <col style="width:27.068437180796735%">
                  <col style="width:72.93156281920328%">
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d3574e200">Property</th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d3574e203">Description</th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d3574e200 ">
                      <samp class="parmname">Show Prediction Label</samp>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d3574e203 ">Shows the prediction label.</td>

                  </tr>
                  <tr class="">
                    <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d3574e200 ">
                      <samp class="parmname">Title</samp>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d3574e203 ">A descriptive label for the prediction.</td>

                  </tr>
                  <tr class="">
                    <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d3574e200 ">
                      <samp class="parmname">Show title</samp>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d3574e203 ">Shows the title of the prediction.</td>

                  </tr>
                  <tr class="">
                    <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d3574e200 ">
                      <samp class="parmname">Prediction score unit</samp>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d3574e203 ">
                      <p>A unit of measure for the prediction. For example: </p>
                      <ul>
                        <li>Currency: For money-based predictions.</li>
                        <li>Percentage: For probability-based predictions.</li>
                        <li>Time interval: For time-based predictions, such as hours, days, and weeks.</li>
                      </ul>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d3574e200 ">
                      <samp class="parmname">Unit precedes score</samp>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d3574e203 ">Shows units preceding the prediction, such as currency symbols. By default, units
                      follow the prediction.</td>

                  </tr>
                  <tr class="">
                    <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d3574e200 ">
                      <samp class="parmname">Positive prediction label</samp>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d3574e203 ">A label for the prediction when the prediction is higher than the threshold in a
                      binary classification model. For example, Win, Retain, and Success.</td>

                  </tr>
                  <tr class="">
                    <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d3574e200 ">
                      <samp class="parmname">Negative prediction label</samp>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d3574e203 ">A label to show when the prediction is lower than the threshold in a binary
                      classification model. For example, Loss, Churn, and Fail.</td>

                  </tr>
                  <tr class="">
                    <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d3574e200 ">
                      <samp class="parmname">Show top predictors</samp>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d3574e203 ">Shows the predictors with the highest impact on the prediction.</td>

                  </tr>
                  <tr class="">
                    <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d3574e200 ">
                      <samp class="parmname">Collapse details</samp>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d3574e203 ">Shows top predictors but hides other details.</td>

                  </tr>
                  <tr class="">
                    <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d3574e200 ">
                      <samp class="parmname">Show ranked probabilities</samp>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d3574e203 ">Shows ranked probabilities for outcome values. Applies only to predictions
                      associated with multiclass classification models.</td>

                  </tr>
                  <tr class="">
                    <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d3574e200 ">
                      <samp class="parmname">Include link to model card</samp>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d3574e203 ">Shows the Learn about this model link that users can click to see the model card
                      associated with this prediction. For more information, see <a href="https://help.salesforce.com/s/articleView?id=analytics.bi_edd_model_manager_model_card.htm&amp;type=5&amp;language=en_US" target="_blank">Configure the Model Card for a Prediction
                        Definition</a>.</td>

                  </tr>
                  <tr class="">
                    <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d3574e200 ">
                      <samp class="parmname">Show improvements</samp>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d3574e203 ">Shows Einstein Discovery suggestions on how to improve the predicted outcome.
                      Applies only to predictions associated with binary classification or numeric
                      models.</td>

                  </tr>
                  <tr class="">
                    <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d3574e200 ">
                      <samp class="parmname">Number of improvements to show</samp>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d3574e203 ">The maximum number of improvements returned on the prediction card. Applies only
                      to predictions associated with binary classification or numeric models.</td>

                  </tr>
                  <tr class="">
                    <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d3574e200 ">
                      <samp class="parmname">Improvement threshold percentage</samp>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d3574e203 ">A number to show only improvements that impact the predicted outcome by this
                      percentage or higher. This number applies only to predictions associated with binary
                      classification or numeric models.</td>

                  </tr>
                  <tr class="">
                    <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d3574e200 ">
                      <samp class="parmname">Show values for predictors</samp>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d3574e203 ">Shows the impact value next to predictors and improvements.</td>

                  </tr>
                  <tr class="">
                    <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d3574e200 ">
                      <samp class="parmname">Show prediction warnings</samp>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d3574e203 ">
                      <p>Shows user warnings. User warnings include:</p>
                      <ul>
                        <li>Missing fields that are required for the model</li>
                        <li>Field values that are outside the valid range that's used to build the predictive
                          model</li>
                      </ul>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d3574e200 ">
                      <samp class="parmname">Calculate prediction as a date</samp>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d3574e203 ">Shows time-based predictions as based on a relative start date and an offset value
                      (the original prediction result).</td>

                  </tr>
                  <tr class="">
                    <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d3574e200 ">
                      <samp class="parmname">Start calculating date prediction from</samp>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d3574e203 ">The date from when you want to start generating predictions.</td>

                  </tr>
                  <tr class="">
                    <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d3574e200 ">
                      <samp class="parmname">Time period</samp>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d3574e203 ">
                      <p>The unit for the offset value—original prediction result—that's used
                        to calculate the predicted date: </p>
                      <ul>
                        <li>Minutes</li>
                        <li>Hours</li>
                        <li>Days</li>
                        <li>Weeks</li>
                        <li>Months</li>
                      </ul>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d3574e200 ">
                      <samp class="parmname">Predicted date format</samp>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d3574e203 ">
                      <p>The predicted date format:</p>
                      <ul>
                        <li>Time Remaining: Formats the prediction according to the selected period.</li>
                        <li>Specific Date: Formats the prediction as a date according to the logged-in user’s
                          locale settings.</li>
                      </ul>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d3574e200 ">
                      <samp class="parmname">Show prediction history starting from</samp>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d3574e203 ">
                      <p>A reference point to show score history, such as: </p>
                      <ul>
                        <li>Last change</li>
                        <li>Last week</li>
                      </ul>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d3574e200 ">
                      <samp class="parmname">Set Component Visibility</samp>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d3574e203 ">Component visibility rules for a device, record field, or other field.</td>

                  </tr>
                </tbody>
              </table>
6. If you select Einstein Predictions & NBA Recommendations or NBA Recommendations as the card to show, perform these steps in the NBA Recommendations section of the component’s configuration panel:
    1. In the Title field, enter a title for the recommendations card.
    2. In the Strategy Source field, select the source of the strategy that’s used to build the strategy.
    3. In the Action Strategy field, select the strategy that you want to show.
        
        The Action Strategy value is required to generate recommendations.
    4. In the Maximum Recommendations Displayed field, enter the maximum number of recommendations to show.
        
        You can display up to 4 recommendations.
    5. Configure these settings as necessary.
        
        - Hide Empty Component: Shows the recommendations component only when recommendations exist.
        - Launch Recommended Action In: Specify whether recommendations open in a display window or a new browser window.
        - Show recommendation title: Shows the title of the recommendation.
        - Show Image: Shows images associated with each shown recommendation. If no images exist, a placeholder is shown.
        - Show Description: Shows each recommendation’s description.
        - Show Reject Option: Shows the reject option.
        - Launch Flow on Rejection: Launches a flow when a user rejects a recommendation. The flow then performs an action, such as updating a case or sending an email.
        - Set Component Visibility: Adds filter conditions and logic to the component properties to enable [Dynamic Lightning Pages](https://help.salesforce.com/s/articleView?id=platform.lightning_page_components_visibility.htm&type=5&language=en_US).
7. Save your work, and then activate the page.

Users can view the predictions and NBA recommendations for the use case on the Lightning Experience record page in real time.
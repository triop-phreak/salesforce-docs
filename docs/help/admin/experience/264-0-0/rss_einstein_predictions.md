---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 178c62a441e6c8e74882c8b130b3ed3fa88ac126d088bceb808cac9275331956
title: Einstein Predictions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/rss_einstein_predictions.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.rss_einstein_predictions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b74cccf9f4db12200317354206b291508b5457f5f0c6451bec026b3152c887c3
description: The Einstein Predictions component lets users display predictions and improvements for a standard or custom object on an Experience Builder site page.
products:
  - Experiences
release: "264"
---
# Einstein Predictions

The Einstein Predictions component lets users display predictions and improvements for a standard or custom object on an Experience Builder site page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d32824e36">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d32824e36 ">To add the Einstein Predictions component to an Experience Builder site
              page</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d32824e36 ">
              <ul>
                <li>Create and Set Up Experiences AND</li>

                <li>Is a member of the site</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d32824e36 ">To view predictions on a site page</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d32824e36 ">View Einstein Discovery Recommendations</td>

          </tr>
        </tbody>
      </table>

After a model is deployed, you can use it to display predictions and improvements for a standard or custom object on an Experience Builder site page.

1. In Experience Builder, open the Experience Builder site page to which you want to add a prediction.
2. Drop the Einstein Predictions component where you want it on the page.
3. In the component configuration panel, use the Prediction lookup to find and select the prediction you want to embed in the site page.
4. Optionally, configure other properties for this prediction as well.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:27.068437180796735%">
              <col style="width:72.93156281920328%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d32824e119">Property</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d32824e122">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d32824e119 ">
                  <samp class="parmname">Prediction</samp>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d32824e122 ">Search for a list of any predictions (deployed models) to which you have
                  access.</td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d32824e119 ">
                  <samp class="parmname">Show Prediction Label</samp>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d32824e122 ">Select this checkbox to show the prediction label.</td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d32824e119 ">
                  <samp class="parmname">Title</samp>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d32824e122 ">Descriptive label for the prediction.</td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d32824e119 ">
                  <samp class="parmname">Show title</samp>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d32824e122 ">Select this checkbox to show the title.</td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d32824e119 ">
                  <samp class="parmname">Prediction score unit</samp>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d32824e122 ">
                  <p>Unit of measure for the prediction. Examples: </p>
                  <ul>
                    <li>Currency for money-based predictions</li>
                    <li>% for probability-based predictions</li>
                    <li>time interval for time-based predictions (hours, days, weeks, and so
                      on)</li>
                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d32824e119 ">
                  <samp class="parmname">Unit precedes score</samp>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d32824e122 ">Select this checkbox to show units preceding the prediction, such as
                  currency symbols. By default, units follow the prediction.</td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d32824e119 ">
                  <samp class="parmname">Positive prediction label</samp>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d32824e122 ">Label to display when the prediction is higher than the threshold in a
                  binary classification model. Examples: Win, Retain, Success, and so on.</td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d32824e119 ">
                  <samp class="parmname">Negative prediction label</samp>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d32824e122 ">Label to display when the prediction is lower than the threshold in a
                  binary classification model. Examples: Loss, Churn, Fail, and so on.</td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d32824e119 ">
                  <samp class="parmname">Show top predictors</samp>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d32824e122 ">Select this checkbox to show the predictors with the highest impact on the
                  prediction.</td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d32824e119 ">Collapse details </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d32824e122 ">Select this checkbox to show top predictors but hide other details.</td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d32824e119 ">
                  <samp class="parmname">Show ranked probabilities</samp>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d32824e122 ">Select this checkbox to show ranked probabilities for outcome values. Applies only to predictions associated with multiclass classification models.</td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d32824e119 ">
                  <samp class="parmname">Include link to model card</samp>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d32824e122 ">Select this checkbox to show the <strong class="uicontrol">Learn about this
                    model</strong> link that users can click to see the model card associated
                  with this prediction.</td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d32824e119 ">
                  <samp class="parmname">Show improvements</samp>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d32824e122 ">Select this checkbox to show Einstein Discovery suggestions on how to
                  improve the predicted outcome. Applies only to predictions associated with
                  binary classification or numeric models.</td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d32824e119 ">
                  <samp class="parmname">Number of improvements to show</samp>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d32824e122 ">Set the maximum number of improvements returned on the prediction card.
                  Applies only to predictions associated with binary classification or numeric
                  models.</td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d32824e119 ">
                  <samp class="parmname">Improvement threshold percentage</samp>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d32824e122 ">Specify a number to display only improvements that impact the predicted
                  outcome by this percentage or higher. Applies only to predictions associated
                  with binary classification or numeric models.</td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d32824e119 ">
                  <samp class="parmname">Show values for predictors</samp>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d32824e122 ">Select this checkbox to show the impact value next to predictors and
                  improvements.</td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d32824e119 ">
                  <samp class="parmname">Show prediction warnings</samp>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d32824e122 ">
                  <p>Select this checkbox to show user warnings, such as: </p>
                  <ul>
                    <li>missing fields that are required for the model</li>
                    <li>field values that are outside of the valid range used to build the
                      predictive model</li>
                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d32824e119 ">
                  <samp class="parmname">Calculate prediction as a date</samp>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d32824e122 ">Select this checkbox to show time-based predictions as based on a relative
                  start date plus an offset value (the original prediction result).</td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d32824e119 ">
                  <samp class="parmname">Start calculating date prediction from</samp>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d32824e122 ">Select the date field to use for when to start calculating the predicted date.</td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d32824e119 ">
                  <samp class="parmname">Time period</samp>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d32824e122 ">
                  <p>Select the unit for the offset value (original prediction result) used to calculate the predicted date.
                  </p>
                  <ul>
                    <li><samp class="parmname">Minutes</samp></li>
                    <li><samp class="parmname">Hours</samp></li>
                    <li><samp class="parmname">Days</samp></li>
                    <li><samp class="parmname">Weeks</samp></li>
                    <li><samp class="parmname">Months</samp></li>
                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d32824e119 ">
                  <samp class="parmname">Predicted date format</samp>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d32824e122 ">
                  <p>Select how to display the predicted date.
                  </p>
                  <ul>
                    <li><samp class="parmname">Time Remaining</samp> formats the prediction according to the
                      selected <samp class="parmname">Time period</samp>.</li>
                    <li><samp class="parmname">Specific Date</samp> formats the prediction as a date according
                      to the logged-in user’s locale settings.</li>
                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d32824e119 ">
                  <samp class="parmname">Show prediction history starting from</samp>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d32824e122 ">
                  <p>Select a reference point to display score history:</p>
                  <ul>
                    <li><samp class="parmname">Last change</samp></li>
                    <li><samp class="parmname">Last week</samp></li>
                  </ul>
                </td>

              </tr>
            </tbody>
          </table>

When a user views this site page, predictions are updated in real time. No writeback to Salesforce is needed.
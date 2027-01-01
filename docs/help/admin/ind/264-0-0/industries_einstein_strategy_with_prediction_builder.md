---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 96b84d974456e6d1c840e0f0ae8b6e9f428069c535d7f9a7cbd8cc729ae94476
title: Create a Strategy by Using Einstein Predictions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/industries_einstein_strategy_with_prediction_builder.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.industries_einstein_strategy_with_prediction_builder.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c14f5f23c439eeecccf098208e23e2529d37b9f6ba4e408343e4fe8498c0895a
description: Create a strategy based on predictions or rules. If you want predictions-based visit recommendations, then create predictions using the Einstein Prediction Builder. And map the prediction fields in the strategy.
products:
  - Consumer Goods
release: "264"
---
# Create a Strategy by Using Einstein Predictions

Create a strategy based on predictions or rules. If you want predictions-based visit recommendations, then create predictions using the Einstein Prediction Builder. And map the prediction fields in the strategy.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> editions where Consumer Goods Cloud is enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d45879e67">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d45879e67 ">To create or manage action strategies:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d45879e67 ">
              <p>Modify All Data</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Manage Next Best Action Strategies</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d45879e67 ">To run an action strategy:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d45879e67 ">
              <p>Run Flows</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Flow User field enabled on the user detail page</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Next Best Action, and select **Next Best Action**.
2. Click **New Strategy**.
3. Enter the name and the API name for the strategy.
4. Click Done.
5. Drag the Generate element onto the canvas.
    
    We recommend that you use the Generate element to load the data. Using the Generate element helps overcome the per-transaction limits imposed by the Salesforce governor.
6. Enter the name and the API name for the element.
7. If using the Load node, configure these parameters.
    1. Enter the name and the API name for the element.
    2. In the Object field, select either Retail Store or an object that has a foreign key relationship with the Retail Store ID field.
    3. Define the conditions that you want Einstein to consider to recommend visits.
8. Click **Done**.
9. Drag the Map element onto the canvas.
10. Enter the name and the API name for the element.
11. Provide these details in the Map Values to Fields section.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d45879e227">Name</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d45879e230">Value</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d45879e233">Type</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d45879e227 ">ActionReference</td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d45879e230 ">Enter the API name of the flow that runs this strategy inside double quotes.</td>

                <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d45879e233 ">Text</td>

              </tr>
              <tr class="">
                <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d45879e227 ">StoreID</td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d45879e230 ">Enter an expression that identifies the relationship between the StoreID field and
                  the object that you selected in the Load element.</td>

                <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d45879e233 ">Text</td>

              </tr>
              <tr class="">
                <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d45879e227 ">Description</td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d45879e230 ">Enter a description. The description is a required field for the Recommendation
                  object.</td>

                <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d45879e233 ">Text</td>

              </tr>
              <tr class="">
                <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d45879e227 ">Reasons</td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d45879e230 ">Enter a value that must be populated in the Recommendation Reason field of the AI
                  Visit Recommendation record. To specify multiple reasons, use ampersand (&amp;) after each
                  reason.</td>

                <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d45879e233 ">Text</td>

              </tr>
              <tr class="">
                <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d45879e227 ">PredictionApiNames</td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d45879e230 ">
                  <p>To create a prediction-based strategy, define the prediction model created using the
                    Einstein Prediction Builder.</p>
                  <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                    <div class="slds-media slds-media_responsive">
                      <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_note.png" alt="Note"></span></div>
                      <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> To use multiple prediction models, use ampersand (&amp;)
                        between the prediction model names.</div>
                    </div>
                  </div>
                </td>

                <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d45879e233 ">Text</td>

              </tr>
              <tr class="">
                <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d45879e227 ">TargetRecordID</td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d45879e230 ">To create a prediction-based strategy, define the ID column name of the object used
                  to create the prediction that the strategy gets mapped to. </td>

                <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d45879e233 ">Text</td>

              </tr>
            </tbody>
          </table>
12. Click **Done**.
13. Drag the Map element after the Generate element.
14. Save your work.
    
    Sales managers and field reps in your org can use this strategy to create visit recommendation requests.

If you want Einstein to provide visit recommendations for specific stores, use the Filter element.
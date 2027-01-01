---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b6852746de24574c912a2021c61444b2389202652f3356ef2b69f22e14e7eb9c
title: Configure the Next Best Action Strategy for Visit Frequency Predictions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/industries_einstein_visit_frequency_strategy_with_einstein_discovery.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.industries_einstein_visit_frequency_strategy_with_einstein_discovery.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 377cdb73e7d780a11149d3c891ccbd918145bcae3d6d8a15c88d6a0bac421c60
description: Configure a Next Best Action (NBA) strategy to load records from CustomObject, and apply relevant rules to generate strategy scores and reasons.
products:
  - Consumer Goods
release: "264"
---
# Configure the Next Best Action Strategy for Visit Frequency Predictions

Configure a Next Best Action (NBA) strategy to load records from CustomObject, and apply relevant rules to generate strategy scores and reasons.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> editions where Consumer Goods Cloud is enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d100948e65">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d100948e65 ">To create or manage action strategies:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d100948e65 ">
              <p>Modify All Data</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Manage Next Best Action Strategies</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d100948e65 ">To run an action strategy:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d100948e65 ">
              <p>Run Flows</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Flow User field enabled on the user detail page</p>
            </td>

          </tr>
        </tbody>
      </table>

To generate model-based predictions, load into your NBA strategy the revenue prediction data that you mapped to the Salesforce custom object. Then map the ID of the revenue prediction record to the EDInsightsId field in your map node.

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
    
      
    | Name | Value | Type |
    | --- | --- | --- |
    | ActionReference | Enter the API name of the flow that runs this strategy inside double quotes. | Text |
    | StoreID | Enter an expression that identifies the relationship between the StoreID field and the object that you selected in the Load element. | Text |
    | Description | Enter a description. The description is a required field for the Recommendation object. | Text |
    | Reasons | Enter a value that must be populated in the Recommendation Reason field of the AI Visit Recommendation record. To specify multiple reasons, use ampersand (&) after each reason. | Text |
    | EDInsightsId | To create a model-based strategy, define the ID column name of the object that contains score and insight for a store and week in which target date lies. | Text |
12. Click **Done**.
13. Drag the Map element after the Generate element.
14. Save your work.
    
    Sales managers and field reps in your org can use this strategy to create visit frequency recommendation requests.

If you want Einstein to provide visit frequency recommendations for specific stores, use the Filter element.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f6d99f2212ab001c67951d7a6fece5be7132c5ad02efa9f8752f60ddade76aca
title: How Risk Score Is Calculated for Change Requests
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_chng_mgmt_risk_calc_logic.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_chng_mgmt_risk_calc_logic.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dde26ca493c6adce9d6eca008b408774e05ca5481991fbd514a707da57b4cbbc
description: The risk score for a change request is calculated using a weighted formula that evaluates change request attributes and optional questionnaire responses. The system produces a numeric score and assigns a corresponding risk level of Low, Medium, High, or Critical.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# How Risk Score Is Calculated for Change Requests

The risk score for a change request is calculated using a weighted formula that evaluates change request attributes and optional questionnaire responses. The system produces a numeric score and assigns a corresponding risk level of Low, Medium, High, or Critical.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

## How the Calculation Works

The risk score is calculated using a weighted sum formula:

```
Risk Score = Σ (Answer Point Value × Attribute Weight)
```

Each factor contributes to the total score based on two components: the **point value** for the selected answer and the weight assigned to that factor. The system evaluates all applicable factors and sums their contributions to produce the final risk score.

The calculation operates in two modes:

- Baseline Mode: Uses only the 5 change request attributes.
- Enhanced Mode: Activated when the risk evaluation questionnaire is completed. Uses attributes plus 10 questionnaire responses.

Salesforce then normalizes the calculated score to a scale of 1–100 and shows the normalized score on the **Risk Score** card. Salesforce divides the calculated risk score by the maximum possible score and multiplies the result by 100. The displayed score is an integer. In the default configuration, the maximum possible score is 126 when the questionnaire is completed.

```
Normalized Risk Score = (Risk Score × 100) ÷ Maximum Possible Score
```

The decision table maps the normalized score to a risk level:

- 1–25: Low
- 26–50: Medium
- 51–75: High
- 76–100: Critical

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_important.png)

Important

Starting in Summer '26, questionnaire responses are preserved when change request attributes are updated. In previous releases, the risk score incorrectly reset to baseline mode when a change request was modified, even if a questionnaire had been completed.

If you upgraded to the Summer '26 release and your risk scores still reset to baseline mode, the corrected flow may not have deployed automatically.

To resolve this, delete your existing active flow for risk evaluation. Navigate to Salesforce Go and turn off the Change Risk Score feature on the Change Management page. Refresh the page and turn the feature back on. This ensures the updated flow template deploys to your org.

## Change Request Attributes

The following change request attributes are always included in the risk calculation. Each attribute has an assigned weight that determines its relative importance, and each answer option has a point value.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:12.5%">
          <col style="width:25%">
          <col style="width:12.5%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d65133e152">Attribute</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d65133e155">Weight</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d65133e158">Answer</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d65133e161">Point Value</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d65133e164">Contribution</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d65133e152 ">Impact</td>

            <td data-label="Weight" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d65133e155 ">3</td>

            <td data-label="Answer" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e158 ">High</td>

            <td data-label="Point Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e161 ">3</td>

            <td data-label="Contribution" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e164 ">3 × 3 = 9</td>

          </tr>
          <tr class="">
            <td data-label="Answer" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e158 ">Medium</td>

            <td data-label="Point Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e161 ">2</td>

            <td data-label="Contribution" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e164 ">3 × 2 = 6</td>

          </tr>
          <tr class="">
            <td data-label="Answer" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e158 ">Low</td>

            <td data-label="Point Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e161 ">1</td>

            <td data-label="Contribution" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e164 ">3 × 1 = 3</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d65133e152 ">Urgency</td>

            <td data-label="Weight" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d65133e155 ">3</td>

            <td data-label="Answer" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e158 ">High</td>

            <td data-label="Point Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e161 ">3</td>

            <td data-label="Contribution" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e164 ">3 × 3 = 9</td>

          </tr>
          <tr class="">
            <td data-label="Answer" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e158 ">Medium</td>

            <td data-label="Point Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e161 ">2</td>

            <td data-label="Contribution" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e164 ">3 × 2 = 6</td>

          </tr>
          <tr class="">
            <td data-label="Answer" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e158 ">Low</td>

            <td data-label="Point Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e161 ">1</td>

            <td data-label="Contribution" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e164 ">3 × 1 = 3</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d65133e152 ">
              <p>Schedule Lead Time </p>
              <p style="margin-bottom:0;">(Days between creation and estimated end
                date)</p>
            </td>

            <td data-label="Weight" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d65133e155 ">3</td>

            <td data-label="Answer" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e158 ">0–5 days</td>

            <td data-label="Point Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e161 ">3</td>

            <td data-label="Contribution" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e164 ">3 × 3 = 9</td>

          </tr>
          <tr class="">
            <td data-label="Answer" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e158 ">6–15 days</td>

            <td data-label="Point Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e161 ">2</td>

            <td data-label="Contribution" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e164 ">3 × 2 = 6</td>

          </tr>
          <tr class="">
            <td data-label="Answer" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e158 ">&gt; 15 days</td>

            <td data-label="Point Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e161 ">1</td>

            <td data-label="Contribution" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e164 ">3 × 1 = 3</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d65133e152 ">
              <p>Associated Issues </p>
              <p style="margin-bottom:0;">(Total incidents and problems linked to the
                change)</p>
            </td>

            <td data-label="Weight" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d65133e155 ">3</td>

            <td data-label="Answer" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e158 ">&gt; 7 incidents or problems</td>

            <td data-label="Point Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e161 ">3</td>

            <td data-label="Contribution" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e164 ">3 × 3 = 9</td>

          </tr>
          <tr class="">
            <td data-label="Answer" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e158 ">2–6 incidents or problems</td>

            <td data-label="Point Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e161 ">2</td>

            <td data-label="Contribution" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e164 ">3 × 2 = 6</td>

          </tr>
          <tr class="">
            <td data-label="Answer" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e158 ">0–1 incidents or problems</td>

            <td data-label="Point Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e161 ">1</td>

            <td data-label="Contribution" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e164 ">3 × 1 = 3</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d65133e152 ">Change Type</td>

            <td data-label="Weight" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d65133e155 ">2</td>

            <td data-label="Answer" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e158 ">Emergency</td>

            <td data-label="Point Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e161 ">3</td>

            <td data-label="Contribution" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e164 ">2 × 3 = 6</td>

          </tr>
          <tr class="">
            <td data-label="Answer" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e158 ">Normal</td>

            <td data-label="Point Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e161 ">2</td>

            <td data-label="Contribution" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e164 ">2 × 2 = 4</td>

          </tr>
          <tr class="">
            <td data-label="Answer" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e158 ">Standard</td>

            <td data-label="Point Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e161 ">1</td>

            <td data-label="Contribution" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e164 ">2 × 1 = 2</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_note.png)

Note If no incidents or problems are associated with the change request, the Associated Issues attribute contributes 0 to the risk score and is excluded from the calculation.

## Risk Evaluation Questionnaire Questions

When a user completes the risk evaluation questionnaire, the system adds 10 additional factors to the calculation. Each question has an assigned weight and multiple answer options with corresponding point values.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:11.11111111111111%">
          <col style="width:22.22222222222222%">
          <col style="width:11.11111111111111%">
          <col style="width:22.22222222222222%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d65133e421">Question</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d65133e424">Weight</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d65133e427">Answer</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d65133e430">Point Value</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d65133e433">Contribution</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Question" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d65133e421 ">How critical is the impact of this change on a configuration item (CI) or
              business service?</td>

            <td data-label="Weight" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d65133e424 ">3</td>

            <td data-label="Answer" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e427 ">Critical</td>

            <td data-label="Point Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e430 ">3</td>

            <td data-label="Contribution" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e433 ">3 × 3 = 9</td>

          </tr>
          <tr class="">
            <td data-label="Answer" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e427 ">Somewhat Critical</td>

            <td data-label="Point Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e430 ">2</td>

            <td data-label="Contribution" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e433 ">3 × 2 = 6</td>

          </tr>
          <tr class="">
            <td data-label="Answer" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e427 ">Not Critical</td>

            <td data-label="Point Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e430 ">1</td>

            <td data-label="Contribution" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e433 ">3 × 1 = 3</td>

          </tr>
          <tr class="">
            <td data-label="Question" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d65133e421 ">How complex is this change? (Consider the number of impacted CIs, tasks,
              and teams.)</td>

            <td data-label="Weight" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d65133e424 ">3</td>

            <td data-label="Answer" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e427 ">Complex</td>

            <td data-label="Point Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e430 ">3</td>

            <td data-label="Contribution" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e433 ">3 × 3 = 9</td>

          </tr>
          <tr class="">
            <td data-label="Answer" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e427 ">Somewhat Complex</td>

            <td data-label="Point Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e430 ">2</td>

            <td data-label="Contribution" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e433 ">3 × 2 = 6</td>

          </tr>
          <tr class="">
            <td data-label="Answer" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e427 ">Easy</td>

            <td data-label="Point Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e430 ">1</td>

            <td data-label="Contribution" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e433 ">3 × 1 = 3</td>

          </tr>
          <tr class="">
            <td data-label="Question" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d65133e421 ">What is the level of difficulty to roll back this change?</td>

            <td data-label="Weight" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d65133e424 ">3</td>

            <td data-label="Answer" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e427 ">Not roll back possible</td>

            <td data-label="Point Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e430 ">4</td>

            <td data-label="Contribution" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e433 ">3 × 4 = 12</td>

          </tr>
          <tr class="">
            <td data-label="Answer" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e427 ">Complex</td>

            <td data-label="Point Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e430 ">3</td>

            <td data-label="Contribution" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e433 ">3 × 3 = 9</td>

          </tr>
          <tr class="">
            <td data-label="Answer" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e427 ">Somewhat Complex</td>

            <td data-label="Point Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e430 ">2</td>

            <td data-label="Contribution" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e433 ">3 × 2 = 6</td>

          </tr>
          <tr class="">
            <td data-label="Answer" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e427 ">Easy</td>

            <td data-label="Point Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e430 ">1</td>

            <td data-label="Contribution" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e433 ">3 × 1 = 3</td>

          </tr>
          <tr class="">
            <td data-label="Question" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d65133e421 ">Is there a redundancy plan in place for this change? (A backup system or
              component that can take over if the infrastructure fails.)</td>

            <td data-label="Weight" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d65133e424 ">3</td>

            <td data-label="Answer" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e427 ">No</td>

            <td data-label="Point Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e430 ">2</td>

            <td data-label="Contribution" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e433 ">3 × 2 = 6</td>

          </tr>
          <tr class="">
            <td data-label="Answer" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e427 ">Yes</td>

            <td data-label="Point Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e430 ">1</td>

            <td data-label="Contribution" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e433 ">3 × 1 = 3</td>

          </tr>
          <tr class="">
            <td data-label="Question" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d65133e421 ">When is this change scheduled to be implemented?</td>

            <td data-label="Weight" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d65133e424 ">3</td>

            <td data-label="Answer" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e427 ">Moratorium Window</td>

            <td data-label="Point Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e430 ">5</td>

            <td data-label="Contribution" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e433 ">3 × 5 = 15</td>

          </tr>
          <tr class="">
            <td data-label="Answer" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e427 ">Peak Business Hours</td>

            <td data-label="Point Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e430 ">4</td>

            <td data-label="Contribution" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e433 ">3 × 4 = 12</td>

          </tr>
          <tr class="">
            <td data-label="Answer" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e427 ">Non-Peak Business Hours</td>

            <td data-label="Point Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e430 ">3</td>

            <td data-label="Contribution" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e433 ">3 × 3 = 9</td>

          </tr>
          <tr class="">
            <td data-label="Answer" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e427 ">Non-Business Hours</td>

            <td data-label="Point Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e430 ">2</td>

            <td data-label="Contribution" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e433 ">3 × 2 = 6</td>

          </tr>
          <tr class="">
            <td data-label="Answer" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e427 ">Maintenance Window</td>

            <td data-label="Point Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e430 ">1</td>

            <td data-label="Contribution" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e433 ">3 × 1 = 3</td>

          </tr>
          <tr class="">
            <td data-label="Question" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d65133e421 ">What is the implementation team's experience with similar
              changes?</td>

            <td data-label="Weight" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d65133e424 ">3</td>

            <td data-label="Answer" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e427 ">New to the activity</td>

            <td data-label="Point Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e430 ">3</td>

            <td data-label="Contribution" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e433 ">3 × 3 = 9</td>

          </tr>
          <tr class="">
            <td data-label="Answer" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e427 ">Familiar with the activity</td>

            <td data-label="Point Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e430 ">2</td>

            <td data-label="Contribution" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e433 ">3 × 2 = 6</td>

          </tr>
          <tr class="">
            <td data-label="Answer" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e427 ">Expert at the activity</td>

            <td data-label="Point Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e430 ">1</td>

            <td data-label="Contribution" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e433 ">3 × 1 = 3</td>

          </tr>
          <tr class="">
            <td data-label="Question" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d65133e421 ">What is the duration of the implementation window?</td>

            <td data-label="Weight" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d65133e424 ">2</td>

            <td data-label="Answer" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e427 ">Insufficient time to implement, verify, and roll back within the window</td>

            <td data-label="Point Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e430 ">3</td>

            <td data-label="Contribution" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e433 ">2 × 3 = 6</td>

          </tr>
          <tr class="">
            <td data-label="Answer" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e427 ">Moderate risk of exceeding implementation window to implement, verify, and roll
              back</td>

            <td data-label="Point Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e430 ">2</td>

            <td data-label="Contribution" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e433 ">2 × 2 = 4</td>

          </tr>
          <tr class="">
            <td data-label="Answer" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e427 ">Adequate time to implement, verify, roll back, and deal with issues</td>

            <td data-label="Point Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e430 ">1</td>

            <td data-label="Contribution" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e433 ">2 × 1 = 2</td>

          </tr>
          <tr class="">
            <td data-label="Question" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d65133e421 ">How many hours are required to implement this change?</td>

            <td data-label="Weight" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d65133e424 ">2</td>

            <td data-label="Answer" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e427 ">&gt; 4 hours</td>

            <td data-label="Point Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e430 ">3</td>

            <td data-label="Contribution" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e433 ">2 × 3 = 6</td>

          </tr>
          <tr class="">
            <td data-label="Answer" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e427 ">1–4 hours</td>

            <td data-label="Point Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e430 ">2</td>

            <td data-label="Contribution" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e433 ">2 × 2 = 4</td>

          </tr>
          <tr class="">
            <td data-label="Answer" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e427 ">&lt; 1 hour</td>

            <td data-label="Point Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e430 ">1</td>

            <td data-label="Contribution" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e433 ">2 × 1 = 2</td>

          </tr>
          <tr class="">
            <td data-label="Question" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d65133e421 ">Is the environment stable to support this change?</td>

            <td data-label="Weight" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d65133e424 ">2</td>

            <td data-label="Answer" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e427 ">Unstable</td>

            <td data-label="Point Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e430 ">3</td>

            <td data-label="Contribution" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e433 ">2 × 3 = 6</td>

          </tr>
          <tr class="">
            <td data-label="Answer" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e427 ">Somewhat Stable</td>

            <td data-label="Point Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e430 ">2</td>

            <td data-label="Contribution" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e433 ">2 × 2 = 4</td>

          </tr>
          <tr class="">
            <td data-label="Answer" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e427 ">Stable</td>

            <td data-label="Point Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e430 ">1</td>

            <td data-label="Contribution" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e433 ">2 × 1 = 2</td>

          </tr>
          <tr class="">
            <td data-label="Question" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d65133e421 ">Can the change be tested post deployment?</td>

            <td data-label="Weight" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d65133e424 ">2</td>

            <td data-label="Answer" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e427 ">No ability to test</td>

            <td data-label="Point Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e430 ">3</td>

            <td data-label="Contribution" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e433 ">2 × 3 = 6</td>

          </tr>
          <tr class="">
            <td data-label="Answer" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e427 ">Ability to test partially</td>

            <td data-label="Point Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e430 ">2</td>

            <td data-label="Contribution" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e433 ">2 × 2 = 4</td>

          </tr>
          <tr class="">
            <td data-label="Answer" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e427 ">Ability to test fully</td>

            <td data-label="Point Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e430 ">1</td>

            <td data-label="Contribution" class="slds-cell-wrap" style="vertical-align:top;" headers="d65133e433 ">2 × 1 = 2</td>

          </tr>
        </tbody>
      </table>

## Example Calculation

A database migration change request is created and a user completes the risk evaluation questionnaire. The system calculates the risk score by summing the contributions from all attributes and questionnaire responses.

Step 1: Calculate Attribute Contributions

- Impact: High (point value 3) × weight 3 = 9
- Urgency: Medium (point value 2) × weight 3 = 6
- Schedule Lead Time: 12 days (point value 2) × weight 3 = 6
- Associated Issues: 3 incidents (point value 2) × weight 3 = 6
- Change Type: Normal (point value 2) × weight 2 = 4

Attribute Subtotal: 9 + 6 + 6 + 6 + 4 = 31

Step 2: Calculate Questionnaire Contributions

- Critical CI impact (point value 3) × weight 3 = 9
- Complex change (point value 3) × weight 3 = 9
- Complex rollback (point value 3) × weight 3 = 9
- No redundancy plan (point value 2) × weight 3 = 6
- Non-peak business hours (point value 3) × weight 3 = 9
- Team familiar with activity (point value 2) × weight 3 = 6
- Moderate window risk (point value 2) × weight 2 = 4
- 1–4 hours implementation (point value 2) × weight 2 = 4
- Somewhat stable environment (point value 2) × weight 2 = 4
- Fully testable (point value 1) × weight 2 = 2

Questionnaire Subtotal: 9 + 9 + 9 + 6 + 9 + 6 + 4 + 4 + 4 + 2 = 62

Step 3: Calculate Total Score and Risk Level

Raw score: 31 (attributes) + 62 (questionnaire) = 93

Normalized score: (93 × 100) ÷ 126 = 74 (rounded). Risk level: High (51–75).

## Customizing Risk Calculation

Admins can customize the weights, point values, and risk level thresholds to align with organizational risk tolerance. To modify the calculation logic, see [Modify Change Risk Assessment Logic for IT Services](https://help.salesforce.com/s/articleView?id=service.it_srvcs_chng_mgmt_cstmiz_decision_table.htm&release=264.0.0&type=5 "Modify the decision table or the expression set to align the automated risk calculation with your organization’s specific needs. The decision table maps the normalized 1–100 score to a risk level.").
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 16c32d798d3b5421dc92065a434937f096dda070b1e04a7441ce93d7d3b49dd6
title: Clinical Measures for Care Gaps
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_integrated_care_management_clinical_measures.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_integrated_care_management_clinical_measures.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 90c28267b8c910c95c9ac51b28b5abcfedd2c470d7757e35573031fb6c713f2e
description: Integrated Care Management supports creating care gaps from clinical measures. An Omniscript evaluates a measure against a patient’s data and if the measure isn’t satisfied, the Omniscript automatically creates a care gap record. To close an open care gap, care managers can reevaluate the measure after a patient has received the required care.
products:
  - Health
release: "264"
---
# Clinical Measures for Care Gaps

Integrated Care Management supports creating care gaps from clinical measures. An Omniscript evaluates a measure against a patient’s data and if the measure isn’t satisfied, the Omniscript automatically creates a care gap record. To close an open care gap, care managers can reevaluate the measure after a patient has received the required care.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
              Cloud</p>
          </td>

        </tr>
      </tbody>
    </table>

A clinical measure is a structured and computable definition of a health-related measure used for assessing a patient’s health status and the quality of care provided.

For example, a measure states that patients with diabetes who have a fasting blood sugar level above 126 mg/dL must take insulin shots 4 times a day, every day. Charles Green is a patient with type 2 diabetes, whose fasting blood sugar levels have been consistently above 130 mg/dL every day for the past 3 months. A care manager evaluates this measure against Charles’ data in Health Cloud using a flow and finds that Charles has been taking only 2 shots a day. Therefore, Charles has a gap in the care he receives. To record this gap, the flow automatically creates a care gap record for Charles. The care gap status is set to Open. The care manager tells Charles that he must start taking 4 insulin shots a day.

Charles is now consistently taking all the shots he needs every day to manage his diabetes. This new data is recorded in Health Cloud and the care manager evaluates the same measure for Charles again. The measure is satisfied and the care gap status is now Closed.

Let’s say the care manager runs the same measure against another patient, Elena Nieto, who is diagnosed with prediabetes. Elena’s fasting blood sugar levels have been consistently 115 mg/dL for the past 3 months. Since one of the measure criteria is to evaluate patients with a fasting blood sugar level higher than 126 mg/dL, Elena isn’t eligible for this measure. The flow creates a care gap record with the status set to Excluded.

You can implement your own trigger-based logic that’s in accordance with the business needs of your organization to evaluate a measure. You can implement this logic using flows, Business Rules Engine, Apex-based triggers, or OmniStudio Integration Procedures. To update the care gap status, use the updateCareGapStatus invocable action in your implementation.

Here’s a video to help you get started.

If you aren’t able to watch the video in full screen mode, open the video on a new tab: [![Watch video](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/play_btn.png)Set Up a Measure to Evaluate Care Gaps](https://salesforce.vidyard.com/watch/ajLcXMj2iDE4NYAhtMkfFx).

- **[Define a Clinical Measure](https://help.salesforce.com/s/articleView?id=ind.hc_admin_integrated_care_management_create_clinical_measure.htm&release=264.0.0&type=5)**  
    Create a clinical measure record to define a clinical measure so that care managers can evaluate it against a patient’s data in Health Cloud using an Omniscript. The Omniscript automatically creates a care gap based on the evaluation.
- **[Create Clinical Measure Criteria](https://help.salesforce.com/s/articleView?id=ind.hc_admin_integrated_care_management_create_clinical_measure_criteria.htm&release=264.0.0&type=5)**  
    A clinical measure has specific criteria that provide a standardized framework to evaluate care gaps. Create a clinical measure criteria record for each criterion. A clinical measure criteria record represents the computable criteria of a measure that a patient’s data is evaluated against. You can associate a clinical measure criteria record with a clinical measure or a clinical measure criteria group.
- **[Create a Clinical Measure Criteria Group](https://help.salesforce.com/s/articleView?id=ind.hc_admin_integrated_care_management_create_clinical_measure_criteria_group.htm&release=264.0.0&type=5)**  
    Create a clinical measure criteria group and associate it with a clinical measure. A clinical measure criteria group represents a group of computable criteria for a clinical measure.
- **[Create a Care Gap Criteria Result](https://help.salesforce.com/s/articleView?id=ind.hc_admin_integrated_care_management_create_care_gap_criteria_result.htm&release=264.0.0&type=5)**  
    Create a care gap criteria result and associate it with a clinical measure criteria and a care gap. A care gap criteria result represents the evaluated result of a clinical measure criteria.
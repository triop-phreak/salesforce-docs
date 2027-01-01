---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9a9489502ad3f75abbf4a41949f67c0f40cc9228d3040dfbd217ccdd41daad0f
title: Enable Users to Create Care Gaps by Evaluating a Measure
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_integrated_care_management_enable_measure_evaluation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_integrated_care_management_enable_measure_evaluation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4cfe46e02e108cbc7f9808cfe3f5dce55803450b24dbe3994a5dd60bae64468d
description: Create a clinical measure and implement a trigger-based logic to evaluate the measure so care managers can create a care gap using the measure evaluation flow.
products:
  - Health
release: "264"
---
# Enable Users to Create Care Gaps by Evaluating a Measure

Create a clinical measure and implement a trigger-based logic to evaluate the measure so care managers can create a care gap using the measure evaluation flow.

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
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d50681e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d50681e66 ">To configure and enable features: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d50681e66 ">Health Cloud Admin permission set </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d50681e66 ">To create a clinical measure:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d50681e66 ">Read, Create, and Edit access on Clinical Measures</td>

          </tr>
        </tbody>
      </table>

To enable care managers to evaluate a measure and create a care gap, you must first enable Care Gap in Setup and place the HealthCloudCareManagementCareGapManager Flexcard on the patient record page.

1. Create a clinical measure to evaluate.
2. Use flows, Business Rules Engine, Apex-based triggers, or Omnistudio Integration Procedures to implement your own trigger-based logic to evaluate the measure. To update the care gap status, use the updateCareGapStatus invocable action in your implementation.
    
    To learn more, continue to [Clinical Measures for Care Gaps](https://help.salesforce.com/s/articleView?id=ind.hc_admin_integrated_care_management_clinical_measures.htm&release=264.0.0&type=5 "Integrated Care Management supports creating care gaps from clinical measures. An Omniscript evaluates a measure against a patient’s data and if the measure isn’t satisfied, the Omniscript automatically creates a care gap record. To close an open care gap, care managers can reevaluate the measure after a patient has received the required care."). You can also view this video: [![Watch video](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/play_btn.png)Set Up a Measure to Evaluate Care Gaps](https://salesforce.vidyard.com/watch/ajLcXMj2iDE4NYAhtMkfFx).

#### See Also

- [_Salesforce Help:_ Create a Clinical Measure](https://help.salesforce.com/s/articleView?id=ind.hc_admin_integrated_care_management_create_clinical_measure.htm&type=5&language=en_US)
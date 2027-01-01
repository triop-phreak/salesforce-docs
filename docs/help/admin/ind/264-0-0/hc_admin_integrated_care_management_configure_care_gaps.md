---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fe62a75afe1d3937c5dcf6e6820f1f768d389db49c810f357d9f25ce7e329b5b
title: Care Gaps
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_integrated_care_management_configure_care_gaps.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_integrated_care_management_configure_care_gaps.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 73f73aa7bd3fd1f3fd4ba9dfe30ea0f12a177d115a22e864ce8d271d6a8947ca
description: When you enable and configure care gaps in Integrated Care Management, care managers can evaluate clinical measures, identify gaps in patient care, and create care plans from care gaps. The care gap Flexcard in the patient record page gives users a comprehensive view of a patient’s care gaps. This Flexcard also has a New Care Gap button that launches the Omniscript for evaluating a clinical measure and creating a care gap.
products:
  - Health
release: "264"
---
# Care Gaps

When you enable and configure care gaps in Integrated Care Management, care managers can evaluate clinical measures, identify gaps in patient care, and create care plans from care gaps. The care gap Flexcard in the patient record page gives users a comprehensive view of a patient’s care gaps. This Flexcard also has a **New Care Gap** button that launches the Omniscript for evaluating a clinical measure and creating a care gap.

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

Here’s a video of the process to help you get started.

If you aren’t able to watch the video in full screen mode, open the video on a new tab: [![Watch video](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/play_btn.png)Design a Care Gap Evaluation Process](https://salesforce.vidyard.com/watch/YCLF3LUS5vPYfdCDXNSCW4).

- **[Enable Care Gaps](https://help.salesforce.com/s/articleView?id=ind.hc_admin_integrated_care_management_enable_care_gaps.htm&release=264.0.0&type=5)**  
    Enable care gaps in Integrated Care Management so that your users can identify gaps in patient care. When you enable care gaps, care managers can access the HealthCloudCareManagementCareGapManager Flexcard, the Omniscript for evaluating a measure and creating a care gap, and the option to create care plans from care gaps.
- **[Add the Care Gaps Flexcard to the Patient Record Page](https://help.salesforce.com/s/articleView?id=ind.hc_admin_integrated_care_management_add_care_gaps_flexcard.htm&release=264.0.0&type=5)**  
    Enable care managers to identify and update care gaps by adding the HealthCloudCareManagementCareGapManager Flexcard to the patient (person account) record page.
- **[Enable Users to Create Care Gaps by Evaluating a Measure](https://help.salesforce.com/s/articleView?id=ind.hc_admin_integrated_care_management_enable_measure_evaluation.htm&release=264.0.0&type=5)**  
    Create a clinical measure and implement a trigger-based logic to evaluate the measure so care managers can create a care gap using the measure evaluation flow.
- **[Guidelines on Care Gap Updates](https://help.salesforce.com/s/articleView?id=ind.hc_admin_integrated_care_management_care_gap_guidelines.htm&release=264.0.0&type=5)**  
    Care gaps are critical healthcare data that determine the timeliness and quality of care a patient receives. To ensure data reliability, Health Cloud restricts updates to certain fields in care gap records depending on the record origin type.
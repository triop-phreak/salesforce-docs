---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 34975f3c4856197209cc379faf3fb6c5a7cfa70adad7a046e7328b98af6b3bd6
title: Set Up Assessments and Recommendations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_integrated_care_management_set_up_assessments_and_recommendations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_integrated_care_management_set_up_assessments_and_recommendations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c7e0255f9a22e2e1e962913434fc440a56b77424cdfbbc6e59f3e3a3805d3a5e
description: To give your users recommendations when they create or update care plans, first create an assessment that they can use to gather information from patients. Then, map the questions and their responses to appropriate recommendations. Finally, set up a decision table to process that mapping.
products:
  - Health
release: "264"
---
# Set Up Assessments and Recommendations

To give your users recommendations when they create or update care plans, first create an assessment that they can use to gather information from patients. Then, map the questions and their responses to appropriate recommendations. Finally, set up a decision table to process that mapping.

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

If you aren’t able to watch the video in full screen mode, open the video on a new tab: [![Watch video](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/play_btn.png)Set Up Assessments and Recommendations for Integrated Care Management in Health Cloud](https://salesforce.vidyard.com/watch/hXRC7MHDsAdBZwgqCPpWgJ) .

1. **[Create an Assessment](https://help.salesforce.com/s/articleView?id=ind.hc_admin_integrated_care_management_create_assessment.htm&release=264.0.0&type=5)**  
    Care managers use assessments to gather information from patients. For an assessment to be compatible with Integrated Care Management, its questions must be of the type single-select or multi-select, and the responses for those questions must be under 255 characters.
2. **[Map Responses to Recommendations](https://help.salesforce.com/s/articleView?id=ind.hc_admin_integrated_care_management_map_response_recommendations.htm&release=264.0.0&type=5)**  
    To map assessment question response options to their corresponding recommendations, use the Assessment Question Response Recommendation object.
3. **[Set Up a Decision Table](https://help.salesforce.com/s/articleView?id=ind.hc_admin_integrated_care_management_set_up_decision_table.htm&release=264.0.0&type=5)**  
    Integrated Care Management uses Decision Tables to process how assessment question responses and recommendations are mapped. Setting up the decision table must be the last step in your data setup for Integrated Care Management. If you map more responses and recommendations after you’ve set up a decision table, you must then refresh that decision table.
4. **[Configure Suggested Assessments for Discovery Framework Assessments](https://help.salesforce.com/s/articleView?id=ind.hc_admin_integrated_care_management_configure_internal_suggested_assessments.htm&release=264.0.0&type=5)**  
    On completion of an internal, Discovery Framework-based assessment, a patient is recommended secondary assessments based on their responses to the primary assessment. To enable suggested assessments for internal assessments, clone and configure the HealthCloudICMGetSuggestedAssessmentsforInternalAssessment integration procedure. Turn on Suggested Assessments for Internal Assessments in Setup. Then, create mappings between primary assessments and suggested assessments by using the Assessment Question Response Recommendation object and creating a decision table.
5. **[Set Up Assessment Prefills](https://help.salesforce.com/s/articleView?id=ind.hc_admin_integrated_care_management_set_up_assessment_prefills.htm&release=264.0.0&type=5)**  
    To enable prefilled assessments for Discovery Framework-based internal assessments, embed the HealthCloudICM\_PrefillAssessmentQuestion integration procedure in the Omniscript of the assessment. With assessment prefills enabled, Integrated Care Management automatically prefills a patient's newly launched assessment based on the most recent and relevant responses from previously submitted responses for the same assessment.
6. **[Unified Search Experience for Assessments](https://help.salesforce.com/s/articleView?id=ind.hc_admin_integrated_care_management_unified_search.htm&release=264.0.0&type=5)**  
    Unified Search Experience enables care managers to find both Discovery Framework-based internal assessments and external assessments such as MCG assessments from a single search bar. Care managers can find Unified Search Experience in the Assessment Finder tab of the Assessment component.
7. **[Version-Aware Historical Access for Internal Assessments](https://help.salesforce.com/s/articleView?id=ind.hc_admin_integrated_care_management_historical_access_internal_assmt.htm&release=264.0.0&type=5)**  
    To enable care managers to open completed Discovery Framework-based internal assessments and view historical responses within their original context, enable Version-Aware Historical View for Internal Assessments. This view helps care managers gain a better understanding of a patient’s health journey by accessing completed assessments, regardless of their current version.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d459727c64c76c28ed99a9ac449e98d4556292d08ee918c5fb6a256763ed5fe2
title: Customize the Assessment Summary Flexcard Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_integrated_care_management__assessment_summary_flexcard.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_integrated_care_management__assessment_summary_flexcard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 697c968c9cd05d2deff7fef3ce606858736b87854760923b1d2325c5eaa8b852
description: Clone and configure the Generative AI Assessment Summary Flexcard to manage suggested actions and custom components. You can either show or hide the Suggested Actions section as per your business requirements. Similarly, you can replace the existing component to use your own custom component. Activate your tailored design to equip care managers with instant and more relevant AI-driven patient assessment insights.
products:
  - Health
release: "264"
---
# Customize the Assessment Summary Flexcard Component

Clone and configure the Generative AI Assessment Summary Flexcard to manage suggested actions and custom components. You can either show or hide the Suggested Actions section as per your business requirements. Similarly, you can replace the existing component to use your own custom component. Activate your tailored design to equip care managers with instant and more relevant AI-driven patient assessment insights.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d115997e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d115997e66 ">To customize a Flexcard:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d115997e66 ">OmniStudio Admin permission set</td>

          </tr>
        </tbody>
      </table>

Note: Clone the Flexcard only if you need to hide the suggested actions or update custom components. Otherwise, use the default version as is.

1. From the App Launcher, find and select **Flexcards**.
2. Open and clone the HealthCloudGenerativeAiAssessmentSummary Flexcard.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note You must retain the exact name HealthCloudGenerativeAiAssessmentSummary for your cloned Flexcard. To bypass system naming restrictions and keep this name, clone the default Flexcard once, and then clone that copy.
3. In the cloned Flexcard, select the industries\_common-assessment-generative-ai-summary Lightning component.
4. Set showRecommendedActions to one of these values:
    - true: Show suggested actions.
    - false: Hide suggested actions.
5. Depending on your business need, make any other changes to the Flexcard such as inserting a custom component.
6. Save and activate the cloned Flexcard.
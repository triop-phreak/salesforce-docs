---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 072ec8d6e60cdea9a8360a37daebd37e8aca558c6ee8289c682cda06c1946ff7
title: Enable Users to Track Assessment Scores
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_assessments_enable_score_components.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_assessments_enable_score_components.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: babb7a090bc3273f4b75201d1ea5b8a9b847671f699232de34131552bf8ac950
description: To enable the Assessment History and Assessment Questions components, place the DiscoveryFrameworkAssessmentHistory, DiscoveryFrameworkAssessmentQuestionsList, and the DiscoveryFrameworkAssessmentQuestion FlexCards on the assessment record page.
products:
  - Health
release: "264"
---
# Enable Users to Track Assessment Scores

To enable the Assessment History and Assessment Questions components, place the DiscoveryFrameworkAssessmentHistory, DiscoveryFrameworkAssessmentQuestionsList, and the DiscoveryFrameworkAssessmentQuestion FlexCards on the assessment record page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud
                or Life Sciences Cloud</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d208934e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d208934e66 ">To use assessments:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d208934e66 ">Industries Assessments permission set license</td>

          </tr>
        </tbody>
      </table>

Before completing this task, first add the Response Value Score field to the Assessment Question Response page using the page layout editor. If you started using Discovery Framework after the Spring ‘24 release, you can skip this step.

1. Open an assessment record page in Lightning App Builder.
2. Place the FlexCard component on your page layout.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_tip.png)
    
    Tip Create a dedicated tab on your page and place the FlexCard inside that tab.
3. Select the FlexCard component you placed on the page.
4. In the component properties pane, find and select DiscoveryFrameworkAssessmentHistory in the Flexcard Name field.
5. Repeat these steps for the DiscoveryFrameworkAssessmentQuestionsList and the DiscoveryFrameworkAssessmentQuestion FlexCards.
6. Save and activate the page.
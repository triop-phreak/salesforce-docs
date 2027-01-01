---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aa983121b48c3f7bdf56b343b8e6b39c2abd4add50ddcc0abc748911bcfdb1cc
title: Create Pulse Check Questions with Icon Responses
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_create_assessment_questions_with_icon_responses.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_create_assessment_questions_with_icon_responses.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 98e3b4b9edb5d54f1c0037e2b4ed99f120c3c0bc852fbe2da165acc7c51d93ee
description: Use the icon data type in Education Cloud to create pulse check assessment questions that students can respond to with emojis. Create a rating scale by assigning numeric values to the icon responses and view the student’s sentiments over time with score graphs.
products:
  - Education
release: "264"
---
# Create Pulse Check Questions with Icon Responses

Use the icon data type in Education Cloud to create pulse check assessment questions that students can respond to with emojis. Create a rating scale by assigning numeric values to the icon responses and view the student’s sentiments over time with score graphs.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Required Editions"><caption>Required Editions</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d74518e78">USER PERMISSIONS NEEDED</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d74518e81">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="USER PERMISSIONS NEEDED" class="slds-cell-wrap" style="vertical-align:top;" headers="d74518e78 ">To create assessment questions:</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d74518e81 ">
              <p style="margin-bottom:0;">Education Cloud Full Access</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Assessment Questions**.
2. Click **New**.
3. Select **Icon** as the data type.
4. To make this question active, select **Active**.
5. Under Response Values, select an icon, and then enter its label and numeric value.
6. To add more rating levels, click **Add Rating Level**.
7. If needed, provide other relevant details.
8. Save your changes.
    
    An assessment question version choice is created with the rating level details.
9. Icon data type doesn’t require a decision matrix for response score calculation. However, if your assessment questions have icon and other data types, ResponseValueScore gets set to null. To avoid this:
    1. Clone the Update Assessment Question Response Score flow.
    2. Modify the section of the new flow as shown.
        
        ![Update Assessment Questions Response Score Flow Modified](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/education_cloud/images/ec_update_assessment_question_response_score_flow_modified.png)
    3. Activate the flow.

See Also:

- [Set Up Pulse Checks](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_pulse_checks.htm&language=en_US)
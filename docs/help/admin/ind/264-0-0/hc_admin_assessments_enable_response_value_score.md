---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ba13e9101fe55069c28f0687be7cf8ca4d4218132f1819669e640cf5c71c92d9
title: Enable Users to Assign Scores to Assessment Question Responses
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_assessments_enable_response_value_score.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_assessments_enable_response_value_score.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5d2b9b47b2e5f4fbfde5575912125322ef6e0c950baea10f00f167b5f842cd10
description: Add the Response Value Score field to the Assessment Question Response page layout so that users can assign scores to assessment question responses. The assessment score is then calculated using those scores.
products:
  - Health
release: "264"
---
# Enable Users to Assign Scores to Assessment Question Responses

Add the Response Value Score field to the Assessment Question Response page layout so that users can assign scores to assessment question responses. The assessment score is then calculated using those scores.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d144670e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d144670e66 ">To use assessments:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d144670e66 ">Industries Assessments permission set license</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note If you started using Discovery Framework after the Spring ‘24 release, you don’t need to complete this task.

1. From Setup, go to the **Object Manager** tab.
2. Click **Assessment Question Response**, and then select **Page Layout**.
3. Click **Assessment Question Response Layout**.
4. Drag the Response Value Score field onto the page layout.
5. Save your changes.
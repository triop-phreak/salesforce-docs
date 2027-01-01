---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6b8d55bbf8637747262427dde91b6f0ccdac4ed3e44231c2bd8c6f0b1900c42d
title: Configure the Acknowledgment Page for Assessment Summaries
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_integrated_care_management__assessment_summary_acknowledgment.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_integrated_care_management__assessment_summary_acknowledgment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 87c0449a8b91f672fec903aebe0477ddcf2bf3f4db75052f9f8868140db01068
description: Verify and update all your existing assessment Omniscripts to include the custom Lightning component and show the Summarize button on the final acknowledgment page. Give care managers instant access to consolidated patient insights immediately after assessment completion.
products:
  - Health
release: "264"
---
# Configure the Acknowledgment Page for Assessment Summaries

Verify and update all your existing assessment Omniscripts to include the custom Lightning component and show the Summarize button on the final acknowledgment page. Give care managers instant access to consolidated patient insights immediately after assessment completion.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d70885e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d70885e66 ">To customize an Omniscript:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d70885e66 ">OmniStudio Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Omniscripts**.
2. Open the assessment Omniscript that you want to update.
3. Locate the Save action.
4. From the Elements panel, drag a Step element after the Save action.
5. Drag a Custom Lightning Web Component element into the step.
6. For the component name, enter cfHealthCloudICMCrossAssessmentParent.
7. In the Custom Lightning Web Component Properties, add this attribute:
    
    - Property name: record-id
    - Property source: %assessmentId%
8. Save and activate the Omniscript.

The Summarize button appears on the acknowledgment page of a completed assessment.
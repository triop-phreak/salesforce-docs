---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 09dd479ae14ab8505d0fa169ef0bf0cb417ea74c20af83d0a2bbf63784816de8
title: Access the Assessment Library
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_fact_finding_access_the_assessment_library.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_fact_finding_access_the_assessment_library.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cae442baacf135e0c906ba1beea3c36a1aa391e1672fc02b415f514429523bec
description: View the associated Assessments and Assessment Library tabs after you add the Assessment component to the account record page. The Assessment component shows assessments that you create using the Discovery Framework.
products:
  - Financial Services
release: "264"
---
# Access the Assessment Library

View the associated Assessments and Assessment Library tabs after you add the Assessment component to the account record page. The Assessment component shows assessments that you create using the Discovery Framework.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d209710e63">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d209710e63 ">To enable Discovery Framework:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d209710e63 ">
              <p>Omnistudio Admin permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Read and Edit permission on
                Discovery Framework objects</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d209710e63 ">To complete an assessment</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d209710e63 ">
              <p style="margin-bottom:0;">Read and Edit permission on Discovery Framework objects</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the app navigation menu, click **Accounts** and select the client record page account where you previously added the Assessment component.
2. To generate the questionnaire, on the Assessment component, click the **Assessment Library** tab.
3. Click **FSCFactFindingQuestionnaire** > **Start**.
4. Fill out the questionnaire and click **Next** > **Save**.
    
    You can see the saved questionnaire in the Assessments component’s tab, where the most recent questionnaire appears at the top of the list. The questionnaire results show a risk score and an investment objective.
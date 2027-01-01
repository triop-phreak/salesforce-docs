---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b85f30ad2198c27083c944d70f8e4cb4c99bbf0d0a1298c6526ed01be38b6cf2
title: Activate Integration Procedures and Omniscripts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_fact_finding_activate.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_fact_finding_activate.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ebd400b9a9be2a125edf2e9433db382b95870c93bad600f860ac97d9788e4ee8
description: View the integration procedures and Omniscripts, then activate them to use them.
products:
  - Financial Services
release: "264"
---
# Activate Integration Procedures and Omniscripts

View the integration procedures and Omniscripts, then activate them to use them.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d102795e63">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d102795e63 ">To enable Discovery Framework:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d102795e63 ">
              <p>Omnistudio Admin permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Read and Edit permission on
                Discovery Framework objects</p>
            </td>

          </tr>
        </tbody>
      </table>

To activate integration procedures and Omniscripts, you must have the permission sets to use Omnistudio.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note You can deploy the Client Fact Finding Sample template only one time. To retain the original components, we recommend that you create new versions or clones of Omnistudio components before modifying them.

1. From the App Launcher, find and select **Omnistudio**.
2. From the app navigation menu, select **Omnistudio Integration Procedures**.
3. Activate **FSCFactFinding/ScoreQuestionnaire**.
4. Similarly, activate **FFSCFactFinding/UpdateAssessmentQuestionResponse**.
5. From the app navigation menu, select **Omniscript**.
6. Activate **FSC/ReviewSummary**.
7. Similarly, activate **FSC/FactFindingQuestionnaire**.
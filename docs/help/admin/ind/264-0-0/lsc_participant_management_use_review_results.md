---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b859746fba5c507e0359f904120ccec52ac87d60894b3b8d56f8ca23e3a0cb0b
title: Review Candidate Evaluation Results
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_participant_management_use_review_results.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_participant_management_use_review_results.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 36f811de39793f379aafef93363d0c47690d084363ae6977393b1ae539005150
description: Use the Evaluation Results tab in the Research Study Candidates page to view the evaluation results of Einstein Candidate Matching. You can also check different versions of evaluation results.
products:
  - Life Sciences
release: "264"
---
# Review Candidate Evaluation Results

Use the Evaluation Results tab in the Research Study Candidates page to view the evaluation results of Einstein Candidate Matching. You can also check different versions of evaluation results.

### Required Editions

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note This tool uses generative AI, which can produce inaccurate or harmful responses. Review for accuracy and safety before using. [Learn more](https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_overview.htm&type=5&language=en_US)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud or Health Cloud and the Participant Enrollment Add-On license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d183158e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d183158e72 ">To view and manage data for clinical trials:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d183158e72 ">
              <p>Clinical Trial Manager</p>
              <p style="margin-bottom:0;">Clinical Trial Coordinator</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select the **Clinical Excellence** console app.
2. Open the Research Study Candidates page to view the list of candidate records.
3. Select the candidate for which you want to review the evaluation results.
4. In the Research Study Candidate record, click the **Evaluation Results** tab.
5. On the results screen, you see different sections.
    - Inclusion Criteria: Determines the criteria required for candidates to be eligible to participate in the study. This section shows the number of participants that meet the criteria.
    - Exclusion Criteria: Determines the criteria that prevent candidates or participants from participating in the study. This section shows the number of excluded participants.
    - Status: This column shows the status that indicates whether the candidate meets the specified criteria.
    - Reason: This column provides context for the status assigned.
    - Matching Reference: This column provides a link to the reference record from which the system matched the criterion.
6. To review different versions of the evaluation results, select the versions from **Evaluation Versions** option.
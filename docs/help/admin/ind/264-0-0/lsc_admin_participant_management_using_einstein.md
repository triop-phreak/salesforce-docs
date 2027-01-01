---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cde727d365ad5c0a0d4a2b93f94950fc2bc6d2f0c2fd9dd38ad8b1accc9837d4
title: Einstein Generative AI for Participant Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_participant_management_using_einstein.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_participant_management_using_einstein.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4be7bb69b54ea03f952ab9058e0c3b29ee51535c9e524b0561864f3e4ad51bae
description: Participant Management’s Einstein Candidate Matching is an AI-enabled feature designed to automatically match candidates to the inclusion and exclusion criteria of research studies. Clinical trial coordinators or recruiters can use this information to build different candidate cohorts.
products:
  - Life Sciences
release: "264"
---
# Einstein Generative AI for Participant Management

Participant Management’s Einstein Candidate Matching is an AI-enabled feature designed to automatically match candidates to the inclusion and exclusion criteria of research studies. Clinical trial coordinators or recruiters can use this information to build different candidate cohorts.

### Required Editions

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note This tool uses generative AI, which can produce inaccurate or harmful responses. Before using, review the output for accuracy and safety. You assume responsibility for how the outcomes of Einstein are applied to your organization. [Learn more](https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_overview.htm&type=5&language=en_US)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud or Health Cloud and the Participant Enrollment Add-On license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d185343e70">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d185343e70 ">To manage data for clinical trials:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d185343e70 ">Clinical Trial Manager</td>

        </tr>
      </tbody>
    </table>

With this feature, you can create a robust pool of candidates who meet specific trial requirements. As a result, you can improve the efficiency of clinical trials and reduce the time and cost of recruiting candidates.

## Candidate Matching Implementation Options

Implement this feature using Generative AI capabilities or a Data Processing Engine with Actionable Lists.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Types of Implementation">
        <caption>Types of Implementation</caption>
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d185343e118">Implementation</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d185343e121">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Implementation" class="slds-cell-wrap" style="vertical-align:top;" headers="d185343e118 ">Einstein Generative AI</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d185343e121 ">
              <p style="margin-bottom:0;">With Generative AI capabilities, the feature understands a research study’s
                inclusion and exclusion criteria. Einstein Candidate Matching uses trial-centric
                criteria to search structured and unstructured data in extensive databases of
                candidate or patient information, such as electronic medical records (EMR) and
                electronic health records (EHRs). This process helps clinical trial recruiters to
                identify all the candidates who qualify for further enrollment-related processes
                like an initial outreach to gauge interest in the trial or perform pre-screening
                for the clinical trial.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Implementation" class="slds-cell-wrap" style="vertical-align:top;" headers="d185343e118 ">Data Processing Engine and Actionable Lists</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d185343e121 ">If you want to implement the Candidate Matching feature without Generative AI
              capabilities, you can use the <strong class="uicontrol">Prepare Candidate Details for Participant
                Management</strong> data processing engine definition and create actionable
              lists definition. This approach helps your users filter out candidates based on some
              basic criteria needed to match candidates to clinical trials.</td>

          </tr>
        </tbody>
      </table>

With the Candidate Matching feature, the clinical trial coordinators are creating a pool of robust candidates to use for outreach. Knowing that these candidates meet the specific requirements of a research study, it’s easier to convert them for final enrollment, which increases candidate conversion rates.

## Candidate Matching Flows

You can use these built-in flows to initiate the candidate evaluation process from accounts, research study candidates, and actionable lists record pages.

- Candidate Evaluation for Research Study
- Evaluate Members for Research Study
- Evaluate Research Study Candidates
- Evaluate Candidates for Research Study

## Candidate Matching Prompt Template

The Evaluate Research Study Candidate prompt template is preconfigured to facilitate candidate evaluation using Einstein Candidate Matching. This prompt template is triggered by the Candidate Evaluation for Research Study flow. The prompt template uses Get Candidate Matching Context Data custom invocable action to get the candidate’s medical data, along with the research study’s inclusion and exclusion criteria. This data is then used to match candidates to trials.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note The prompt template isn’t editable and therefore can’t be customized.

## Candidate Matching Quick Actions to Launch Flows

You can initiate the candidate evaluation process using the built-in quick actions from object record pages with a single click.

 
| Object | Quick Action |
| --- | --- |
| Accounts (detail page) | Evaluate Candidate |
| Accounts (list view page) | Evaluate Candidates |
| Research Study Candidates (detail page) | Evaluate Candidate |
| Research Study Candidates (list view page) | Evaluate Candidates |
| Actionable Lists | Evaluate Candidates |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note These quick actions are preconfigured on Accounts and Research Study Candidate record pages. To initiate candidate evaluation from actionable list members, you must create a bulk action configuration on Accounts.

- **[Enable Candidate Matching for Participant Management](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_participant_management_enable_candidate_matching.htm&release=264.0.0&type=5)**  
    Give your users access to candidate matching features by enabling org preference in your Salesforce org. Users can then choose either AI-enabled Einstein Candidate Matching or a data processing engine with actionable lists as an implementation method to identify candidates for clinical trials.
- **[Set Up Candidate Matching Using Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_participant_management_setup_candidate_matching.htm&release=264.0.0&type=5)**  
    Use the Participant Management’s Einstein Candidate Matching feature to automatically identify candidates who meet the criteria for specific clinical trials. With this feature, your users can build a robust pool of qualified candidates aligned with each trial's requirements.
- **[Troubleshoot Batch Job Execution Errors](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_participant_management_debug_batch_job.htm&release=264.0.0&type=5)**  
    Einstein Candidate Matching uses a batch job to process large volumes of records within the flow to match candidates with clinical trials. If you encounter issues while executing the batch job, you can debug them.
- **[Set Up Candidate Matching Using Data Processing Engine and Actionable Lists](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_participant_management_setup_candidate_matching_dpe.htm&release=264.0.0&type=5)**  
    Help users in setting up the Participant Management’s Candidate Matching feature by using data processing engine and actionable lists. This approach helps them filter out candidates based on some basic criteria that are needed to match candidates to clinical trials.
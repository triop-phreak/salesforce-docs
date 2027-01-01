---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a71522436013520daa8daee775055ce1a4fc958a8101e9a36a9bebb0dfd63a88
title: Set Up Criteria-Based Block Randomization
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_participant_management_randomization_block_noncentral_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_participant_management_randomization_block_noncentral_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2e79dcf0c73d55acfb2d1741c34edf0d198cd86ed277ec4a32a074fcd082125e
description: Help your users implement criteria-based randomization in clinical trials with flows and invocable actions. With the custom implementation, you can extend its capabilities further to randomly assign candidates to comparison groups.
products:
  - Life Sciences
release: "264"
---
# Set Up Criteria-Based Block Randomization

Help your users implement criteria-based randomization in clinical trials with flows and invocable actions. With the custom implementation, you can extend its capabilities further to randomly assign candidates to comparison groups.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud or Health Cloud and the Participant Enrollment Add-On license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d108859e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d108859e66 ">To create records and manage randomization data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d108859e66 ">Clinical Trial Manager</td>

          </tr>
        </tbody>
      </table>

About this task

Create research study comparison group records with individual allocation ratios.

Define Research Study Randomization Criteria for a Research Study.

- The criteria are a combination of a set of factors, for example, a combination of Care Program Site, Gender, and Age Group.
- The entity Research Study Randomization Criteria captures the combination of these factors.
- You can introduce new fields in Research Study Randomization Criteria to accommodate additional factors for defining the criteria.
- After the factors are defined, you must populate individual records for Research Study Randomization Criteria, where each Criteria record corresponds to a combination of factors.
- For example, consider a study that requires two factors: care program site and gender. If the study is being conducted at two sites (site A and site B), and if two genders are considered (male and female), then the combination will be four possible criteria records.

After the criteria are defined, the admin has to specify a flow definition that takes in a particular Research Study Candidate ID and returns the Research Study Randomization Criteria ID to which the candidate belongs.

- For example, a candidate, Charles, who has enrolled at site A, must belong to Criteria 1.
- Since the process of determining the criteria of a candidate can change across different implementations, the setup requires you to create a flow that accommodates this work.
- The flow defined by you must use a decision table to find a matching criteria for a participant. A built-in implementation with a decision table and an auto launch flow has been provided, you can extend its capabilities further depending on your business use case. An auto-launch template flow Trail Management: Get Research Study Randomization Criteria for Enrolled Candidates has been included as the default implementation.
- Create a custom flow that returns the randomization criteria for a give candidate. It must have two input string variables with apiName researchStudyCandidateId and researchStudyRandomizationId. It must have an output variable with apiName researchStudyRandomizationCriteriaId.

1. From the App Launcher, find and select **Research Study Randomizations**.
2. Click **New**.
3. Enter a name for the research study randomization.
4. Select the research study that the randomization is associated with.
5. For algorithm type, select **Block**.
6. Enter a description for the research study randomization.
7. For randomization level, select **Noncentral**.
8. Enter the apiName of the flow that you cloned in the Algorithm Flow Definition.
    
    If you selected algorithm type as Block and randomization level as Noncentral, you can clone the Trial Management: Get Research Study Randomization Criteria for Enrolled Candidates flow. This flow calls an action to lookup in the decision table to get the ID of the Research Study Randomization Criteria record. To add new fields as input, you must create fields in Research Study Randomization Criteria.
9. The block randomization works as follows.
    1. Creation of Research Study Randomization Blocks, where in each Research Study Randomization Block is associated to a set of Research Study Randomization Block Slots.
    2. Each Research Study Randomization Block Slot is related to a Research Study Comparison Group.
    3. The Generation of the blocks will be done first and the generated block slots are used for assigning candidates to comparison groups.
10. The generation of blocks can be done during the setup before the actual assignment process through the Setting up the generation of blocks invocable action and the generated blocks are used by the assignment process.
11. Select the **Randomization Assigns Candidates to Groups** option to store the association between Research Study Candidate and the Assigned Research Study Comparison Group as a record in the Research Study Comparison Group Candidates.
12. If the generation step isn’t needed, then select **Generate Block on Demand** option.
    
    When you activate this setting, the system dynamically creates blocks when participants enroll. This action ensures that randomization proceeds without waiting for predefined blocks to fill.
13. Select the status as **Active** for the Research Study Randomization.
14. Save your changes.
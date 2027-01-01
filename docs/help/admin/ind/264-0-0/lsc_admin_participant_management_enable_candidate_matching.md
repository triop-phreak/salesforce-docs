---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1521bbfc54c12d4c6b7605651f2c76a67042c438c2e265f97822ef60d1f0b8f8
title: Enable Candidate Matching for Participant Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_participant_management_enable_candidate_matching.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_participant_management_enable_candidate_matching.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 422777c661c23defce97291139d6a2d47d6aad8bf8a996351dda77344490bd77
description: Give your users access to candidate matching features by enabling org preference in your Salesforce org. Users can then choose either AI-enabled Einstein Candidate Matching or a data processing engine with actionable lists as an implementation method to identify candidates for clinical trials.
products:
  - Life Sciences
release: "264"
---
# Enable Candidate Matching for Participant Management

Give your users access to candidate matching features by enabling org preference in your Salesforce org. Users can then choose either AI-enabled Einstein Candidate Matching or a data processing engine with actionable lists as an implementation method to identify candidates for clinical trials.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud or Health Cloud and the Participant Enrollment Add-On license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d65529e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d65529e66 ">To manage data for clinical trials:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d65529e66 ">Clinical Trial Manager</td>

          </tr>
        </tbody>
      </table>

1. Turn on **Candidate Matching**.
    1. From Setup, in the Quick Find box, enter Participant Management Settings, and select it.
    2. Turn on **Participant Recruitment and Enrollment**.
    3. In the Participant Management Setup page, go to the Match Candidates to Trials section and turn on **Candidate Matching**.
2. Turn on FHIR-aligned clinical data model.
    1. From Setup, in the Quick Find box, enter FHIR, and select **FHIR R4 Support Settings**.
    2. In the FHIR R4 Support Settings page, turn on **FHIR-Aligned Clinical Data Model**.
3. From Setup, enable these features if you are using Einstein Generative AI as your implementation method:
    - [Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&type=5&language=en_US)
    - [Context Definition](https://help.salesforce.com/s/articleView?id=ind.context_service_turn_on_context_service.htm&type=5&language=en_US)
4. From Setup, enable these features if you are using data processing engine and actionable lists as your implementation method:
    - [Data Pipelines](https://help.salesforce.com/s/articleView?id=sf.reference_data_processing_engine_requirements.htm&language=en_US)
    - [Actionable Segmentation](https://help.salesforce.com/s/articleView?id=ind.actionable_segmentation_enable_feature.htm&type=5&language=en_US)

With the necessary features for Candidate Matching now enabled, assign the required permissions to your users.

#### See Also

- [_Salesforce Help_: Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai.htm&type=5&language=en_US)
- [_Salesforce Help_: Einstein Generative AI for Participant Management](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_participant_management_using_einstein.htm&type=5&language=en_US)
- [_Salesforce Help_: Add Data for Candidate Matching](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_participant_management_data_setup.htm&type=5&language=en_US)
- [Enable Candidate Matching for Participant Management](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_participant_management_enable_candidate_matching.htm&release=264.0.0&type=5 "Give your users access to candidate matching features by enabling org preference in your Salesforce org. Users can then choose either AI-enabled Einstein Candidate Matching or a data processing engine with actionable lists as an implementation method to identify candidates for clinical trials.")
- [Assign Permission Sets for Participant Management Users](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_participant_management_assign_permissions.htm&release=264.0.0&type=5 "Participant Management offers five permission sets: Clinical Trial Manager, Clinical Trial Coordinator, Clinical Trial Participant, Clinical Trial Guest, and Clinical Trial Site Coordinator in Experience Cloud. Assign the necessary permission sets to users according to their roles.")
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3863c0834e725c739da2cb5eed9e98f35a8fda873e8415d6d4264457704df571
title: Generate Patient Outcome Summary
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_patient_program_outcome_management_generate_patient_outcome_summary.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_patient_program_outcome_management_generate_patient_outcome_summary.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 49193bcc0703a05a337262987f9e3077b32f5f4de94f1ea76b3a9835fafabad3
description: Gain valuable insights into individual patient performance and engagement through a comprehensive summary view. Patient Program Outcome Management uses Einstein generative AI capabilities to generate patient outcome summary for defined outcomes over a specific period. This summary plays a key role in identifying the patient drop-off risks and helps reps take the steps to improve patient engagement and adherence.
products:
  - Life Sciences
release: "264"
---
# Generate Patient Outcome Summary

Gain valuable insights into individual patient performance and engagement through a comprehensive summary view. Patient Program Outcome Management uses Einstein generative AI capabilities to generate patient outcome summary for defined outcomes over a specific period. This summary plays a key role in identifying the patient drop-off risks and helps reps take the steps to improve patient engagement and adherence.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud or Life Sciences Cloud, and Einstein GPT Platform and Einstein GPT Prompt Builder Add-On licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d82188e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d82188e66 ">To generate a patient outcome summary for program leads:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d82188e66 ">
              <p>Context Service Admin permission set</p>
              <p>AND</p>
              <p>Context Service Runtime
                permission set</p>
              <p>AND</p>
              <p>Prompt Template Manager permission
                set</p>
              <p>AND</p>
              <p>Prompt Template User permission set</p>
              <p>AND</p>
              <p>Access Patient
                Support Programs as a Program Lead permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Patient Program Outcome Management permission set</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d82188e66 ">To generate a patient outcome summary for patient services reps:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d82188e66 ">
              <p>Context Service Admin permission set</p>
              <p>AND</p>
              <p>Context Service Runtime
                permission set</p>
              <p>AND</p>
              <p>Prompt Template Manager permission
                set</p>
              <p>AND</p>
              <p>Prompt Template User permission set</p>
              <p>AND</p>
              <p>Access Patient
                Support Programs as a Case Agent permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Patient Program Outcome Management permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

The summary is divided into three sections. The first section highlights the patient’s performance against the defined outcomes and time period. The second section outlines what is going well, while the third section identifies areas that need improvement along with recommended next best actions. This summary can be easily copied with a single click.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_important.png)

Important If you wish to customize the Generate Patient Summary flow as per your business needs, you must implement the `TransposeContext` interface.

You can easily generate the patient outcome summary for any care program enrollee with just the click of one button. Here are the steps to generate a patient outcome summary.

1. From the App Launcher, find and select **Care Program Enrollee**.
2. Click any care program enrollee.
3. Click **Generate Patient Summary**.
    
    The Generate Patient Summary screen flow is launched.
4. To proceed, click **Got It**.
    
    ![Einstein Disclaimer](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/lsc_pharmacy_benefits_verification_einstein_disclaimer.png)
5. Select the outcomes for which you want to generate the summary. Select **All**, or any individual outcomes, and click **Next**.
6. Select the time period for which you want to generate the summary, and click **Next**.
    
    The patient outcome summary is generated.
    
    Here’s a sample patient outcome summary.
    
    ![Sample Patient Outcome Summary](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/lsc_patient_program_outcome_management_sample_patient_outcome_summary.png)

To copy the patient outcome summary, click **Copy**. You can share this summary with the patient, healthcare provider, or practitioner.

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_warning.png)

Warning This tool uses generative AI, which can produce inaccurate or harmful responses. Before using, review the output for accuracy and safety. You assume responsibility for how the outcomes of Einstein are applied to your organization.

#### See Also

- [_Salesforce Help_: Einstein Generative AI & Trust](https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_overview.htm&type=5&language=en_US)
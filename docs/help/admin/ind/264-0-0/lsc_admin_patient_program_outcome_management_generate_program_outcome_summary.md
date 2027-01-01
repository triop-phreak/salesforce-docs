---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 53c2c4bf0c852d7a6ebb4ca3b0d5ff1980b95fddb7ae9ac068aca5385d331359
title: Generate Program Outcome Summary
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_patient_program_outcome_management_generate_program_outcome_summary.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_patient_program_outcome_management_generate_program_outcome_summary.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6ad68c357a138a00de2ffdcddc35f7cce9280f9f36e1b11911bcb5aad2d069bd
description: With the power of Einstein generative AI, Patient Program Outcome Management enables program leads to generate a comprehensive program summary for defined outcomes over a specific period. This summary provides detailed insights into overall program performance and effectiveness. It also helps program leads take informed decisions to mitigate risks and take the steps to improve the overall program performance. These next best actions make sure that the program achieves the intended outcomes and deliver value to patients.
products:
  - Life Sciences
release: "264"
---
# Generate Program Outcome Summary

With the power of Einstein generative AI, Patient Program Outcome Management enables program leads to generate a comprehensive program summary for defined outcomes over a specific period. This summary provides detailed insights into overall program performance and effectiveness. It also helps program leads take informed decisions to mitigate risks and take the steps to improve the overall program performance. These next best actions make sure that the program achieves the intended outcomes and deliver value to patients.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud or Life Sciences Cloud, and Einstein GPT Platform and Einstein GPT Prompt Builder Add-On licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d81381e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d81381e66 ">To generate a patient outcome summary for program leads:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d81381e66 ">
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
        </tbody>
      </table>

The summary is divided into three sections. The first section highlights the program’s performance against the defined outcomes and time period. The second section outlines what is going well, while the third section identifies areas that need improvement along with recommended next best actions. You can easily copy the summary with a single click.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_important.png)

Important If you wish to customize the GenerateCareProgramSummary flow as per your business needs, you must implement the `TransposeContext` interface.

You can easily generate the program outcome summary for any care program with just the click of one button.

1. From the App Launcher, find and select **Care Program**.
2. Click any care program.
3. Click **Generate Program Summary**.
    
    The Generate Care Program Summary screen flow is launched.
4. To proceed, click **Got It**.
    
    ![Einstein Disclaimer](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/lsc_pharmacy_benefits_verification_einstein_disclaimer.png)
5. On the next screen, select the outcomes against which you want to generate the summary. You can select **All**, or any individual outcomes, and click **Next**.
6. On the next screen, select the time period against which you want to generate the summary, and click **Next**.
    
    The program outcome summary is generated.
    
    Here’s a sample program outcome summary.
    
    ![Sample Program Outcome Summary](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/lsc_patient_program_outcome_management_sample_program_outcome_summary.png)

To copy the program outcome summary, click **Copy**. You can share this summary with the patient, healthcare provider, or practitioner.

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_warning.png)

Warning This tool uses generative AI, which can produce inaccurate or harmful responses. Before using, review the output for accuracy and safety. You assume responsibility for how the outcomes of Einstein are applied to your organization.

#### See Also

- [_Salesforce Help_: Einstein Generative AI & Trust](https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_overview.htm&type=5&language=en_US)
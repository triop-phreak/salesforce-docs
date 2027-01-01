---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dbd41b6a622ba172add5fc3f06863a4e7d38dc59f09ba3b9b73bcfa31ac58d00
title: Generate Pharmacy Benefits Summary
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_pharmacy_benefits_verification_generate_pharmacy_benefits_summary.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_pharmacy_benefits_verification_generate_pharmacy_benefits_summary.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f0b8939b2309341d284a431f3f7c6e6c339b82cb439ab34d566a09c5c414e7e7
description: Pharmacy Benefits Verification includes Einsten Generative AI to generate the pharmacy benefits summary for reps. You can share this benefit summary with patients, prescribers, and practitioners. The summary helps providers recommend appropriate assistance programs to patients, and helps reps make informed decisions, such as enrolling patients in appropriate assistance programs.
products:
  - Life Sciences
release: "264"
---
# Generate Pharmacy Benefits Summary

Pharmacy Benefits Verification includes Einsten Generative AI to generate the pharmacy benefits summary for reps. You can share this benefit summary with patients, prescribers, and practitioners. The summary helps providers recommend appropriate assistance programs to patients, and helps reps make informed decisions, such as enrolling patients in appropriate assistance programs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud or Life Sciences Cloud, and Einstein GPT Platform and Einstein GPT Prompt Builder Add-On licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d164085e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d164085e66 ">To generate pharmacy benefits summary</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d164085e66 ">
              <p>Context Service Admin permission set</p>
              <p>AND</p>
              <p>Context Service Runtime permission set</p>
              <p>AND</p>
              <p>Prompt Template Manager permission set</p>
              <p>AND</p>
              <p>Prompt Template User permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Manage Pharmacy Benefits Verification permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you generate the pharmacy benefits summary, make sure the verification request is initiated.

With Pharmacy Benefits Verification, reps can generate a concise summary of a patient’s pharmacy benefits with a single click.

The summary includes the information related to the patient, insurance coverage, drug, and pharmacy benefits. It also includes additional information, and the next steps that reps must take in the patient’s pharmacy benefits verification journey. You can easily copy the summary with a single click.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_important.png)

Important To customize the Generate Benefit Summary flow according to your business needs, implement the `TransposeContext` interface.

1. From the App Launcher, find and select **Care Program Enrollee**.
2. Select a care program enrollee.
3. On the Pharmacy Benefits Verification tab, in the Benefits Summary section, click **Generate Summary**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
    
    Note The tab name can vary based on the admin setup of your Salesforce org.
    
    The Generate Benefit Summary flow is launched.
4. To accept the disclaimer for Einstein AI usage, click **Got It**.
    
    ![Einstein Disclaimer](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/lsc_pharmacy_benefits_verification_einstein_disclaimer.png)
    
    The benefits summary is generated.
    
    Here’s a sample benefit summary.
    
    ![Pharmacy Benefits Summary](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/lsc_pharmacy_benefits_verification_benefits_summary.png)

To copy the benefits summary to the clipboard, click **Copy**. You can share this summary with the patient, healthcare provider, or practitioner.

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_warning.png)

Warning This tool uses generative AI, which can produce inaccurate or harmful responses. Before using, review the output for accuracy and safety. You assume responsibility for how the outcomes of Einstein are applied to your organization.

#### See Also

- [_Salesforce Help_: Einstein Generative AI & Trust](https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_overview.htm&type=5&language=en_US)
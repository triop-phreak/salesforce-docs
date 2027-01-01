---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d4c7ee987fc76131c2a3f45dbf0e83fa03ac84917fd6559b478a9bd8be0d35f9
title: Generate Call Script
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_pharmacy_benefits_verification_generate_call_script_summary.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_pharmacy_benefits_verification_generate_call_script_summary.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bf6b4d378e1d3ab6e714ff5c62eaacbe88b23b12c52634d9a8e773b55930a6a7
description: Reduce the time patient services reps spend on call with payors to determine the missing fields from the benefits summary. Pharmacy Benefits Verification uses Einstein Generative AI to help patient services reps generate a call script, which they can use to fetch missing coverage information from payors.
products:
  - Life Sciences
release: "264"
---
# Generate Call Script

Reduce the time patient services reps spend on call with payors to determine the missing fields from the benefits summary. Pharmacy Benefits Verification uses Einstein Generative AI to help patient services reps generate a call script, which they can use to fetch missing coverage information from payors.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud or Life Sciences Cloud, and Einstein GPT Platform and Einstein GPT Prompt Builder Add-On licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d59445e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d59445e66 ">To generate call script</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d59445e66 ">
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

Before you generate the call script for payors, make sure the verification request is initiated.

With Pharmacy Benefits Verification, patient services reps can generate a call script by using an auto-launched flow. This call script includes a subset of the missing information in the benefits summary that's required to complete the patient’s pharmacy benefits verification request.

The call script is divided into four sections. The first section highlights the patient’s information. The second section outlines the insurance coverage information, and the third section highlights the information related to the drug that’s prescribed to the patient. The fourth section includes the list of all the fields that the coverage information is missing for. You can copy this script with a single click.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_important.png)

Important To customize the Generate Call Script flow according to your business needs, implement the `TransposeContext` interface.

1. From the App Launcher, find and select **Care Program Enrollee**.
2. Select a care program enrollee.
3. On the **Pharmacy Benefits Verification** tab, in the Benefits Summary section, click **Generate Call Script**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
    
    Note The tab name can vary based on the admin setup of your Salesforce org.
    
    The Generate Call Script flow is launched.
4. To accept the disclaimer for Einstein AI usage, click **Got It**.
    
    ![Einstein Disclaimer](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/lsc_pharmacy_benefits_verification_einstein_disclaimer.png)
    
    The call script is generated.
    
    Here’s a sample call script.
    
    ![Call Script](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/lsc_pharmacy_benefits_verification_call_script.png)

To copy the call script to the clipboard, click **Copy**.

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_warning.png)

Warning This tool uses generative AI, which can produce inaccurate or harmful responses. Before using, review the output for accuracy and safety. You assume responsibility for how the outcomes of Einstein are applied to your organization.

#### See Also

- [_Salesforce Help_: Einstein Generative AI & Trust](https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_overview.htm&type=5&language=en_US)
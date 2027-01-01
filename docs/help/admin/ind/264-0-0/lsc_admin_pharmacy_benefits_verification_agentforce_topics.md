---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c333a8b6a1606f9056fd6f945a6ca42c4b5af0bf90efef96d64d36a9828e3927
title: Agentforce Topic for Pharmacy Benefits Reverification
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_pharmacy_benefits_verification_agentforce_topics.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_pharmacy_benefits_verification_agentforce_topics.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b7753b1ec917061d962f99d4699c0f94c3e66dc7f096c9703dfa751e5c68e3ca
description: Patient services programs (PSP) reps can use Benefits Reverification agent topic to draft and send emails to patients for verifying their personal and healthcare details. The email includes an assessment URL for patients to provide their updated information. After the patient submits the details, reps can summarize and review the response to compare existing and new information.
products:
  - Life Sciences
release: "264"
---
# Agentforce Topic for Pharmacy Benefits Reverification

Patient services programs (PSP) reps can use Benefits Reverification agent topic to draft and send emails to patients for verifying their personal and healthcare details. The email includes an assessment URL for patients to provide their updated information. After the patient submits the details, reps can summarize and review the response to compare existing and new information.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud or Life Sciences Cloud licenses and Agentforce for Life Sciences Cloud or Agentforce for Health Cloud, Flex Credits Metering, Agentforce Employee Agent, Einstein GPT Platform, Einstein GPT Copilot, and Einstein GPT Prompt Builder add-on licenses</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note The user interface of this product is available in English only and may not be fully supported in other languages.

The Benefits Reverification agent topic provides these standard out of the box agent actions.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:25%">
        <col style="width:25%">
        <col style="width:25%">
        <col style="width:25%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d61604e74">Agent Action Name</th>
          <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d61604e77">Description</th>
          <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d61604e80">Example utterances</th>
          <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d61604e83">Example use case</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Agent Action Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d61604e74 ">Draft or Revise Email </td>

          <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d61604e77 ">Drafts an email to verify patient's personal, drug, pharmacy, healthcare
            provider, and insurance details associated with the current care benefit verify
            request. Sends an assessment URL that a patient can use to provide the updated
            details.</td>

          <td data-label="Example utterances" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d61604e80 "><a name="lsc_admin_pharmacy_benefits_verification_agentforce_topics__ul_zgx_nxy_pfc"><!-- --></a>
            <ul id="lsc_admin_pharmacy_benefits_verification_agentforce_topics__ul_zgx_nxy_pfc">
              <li>Create a draft email for benefits reverification.</li>

              <li>Generate an email confirming the reverification of benefits.</li>

            </ul>
          </td>

          <td data-label="Example use case" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d61604e83 ">When a Patient Services Program (PSP) rep wants to automate the collection of
            patient information instead of manually gathering the information, they can use this
            agent action to draft an email with an assessment URL.</td>

        </tr>
        <tr class="">
          <td data-label="Agent Action Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d61604e74 ">Summarize Patient Response for Benefits Reverification</td>

          <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d61604e77 ">Analyzes the patient's response for benefit reverification email and summarizes
            the changes to the benefits verification request, including personal, drug, healthcare
            provider, pharmacy, and insurance details.</td>

          <td data-label="Example utterances" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d61604e80 "><a name="lsc_admin_pharmacy_benefits_verification_agentforce_topics__ul_ahx_nxy_pfc"><!-- --></a>
            <ul id="lsc_admin_pharmacy_benefits_verification_agentforce_topics__ul_ahx_nxy_pfc">
              <li>Provide a summary of the patient's response.</li>

              <li>Summarize what the patient has shared for benefits reverification.</li>

            </ul>
          </td>

          <td data-label="Example use case" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d61604e83 ">To maintain the data accuracy, a PSP rep can review the details provided by the
            patient before updating it. The PSP rep can use this agent action to summarize the
            patient's response to the assessment.</td>

        </tr>
      </tbody>
    </table>

If there aren't any changes in patient's insurance details, an Update Details follow-up action becomes available after the Summarize Patient Response for Benefits Reverification action. The Update Details action enables PSP reps to automatically update the benefits verification request and its associated records.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_important.png)

Important

The Update Details button isn't shown when there's any change to the patient's insurance details. To update the patient details, a PSP rep can manually create insurance and care benefit verification request records.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note To send emails from Salesforce, Life Sciences Pharmacy Benefits Reverification requires domain-level and user-level email verification. Email delivery fails if either the user's email address or the email-sending domain is unverified. See [Requirements to Send Email from Salesforce](https://help.salesforce.com/s/articleView?id=xcloud.security_email_verification_requirements.htm&type=5&language=en_US).

#### See Also

- [_Salesforce Help_: Agent Topics](https://help.salesforce.com/s/articleView?id=ai.copilot_topics.htm&language=en_US)
- [_Salesforce Help_: Agentforce and Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai.htm&language=en_US)
- [_Salesforce Help_: Agent Actions](https://help.salesforce.com/s/articleView?id=ai.copilot_actions.htm&language=en_US)
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c6aa2287be15725d744406be11a5b64bd09902f054e4ded1e371eb84a827127f
title: Create a Patient Precall Summary with Einstein
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_einstein_summarize_precall_information.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_einstein_summarize_precall_information.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: da3861f5a5a3bb2e6caf226ca829c07a994b78a8aaf4d9217629853f475e51d6
description: As a caregiver, automate the preparation for patient visits with the built-in Draft Patient Precall Summary prompt template available on the patient account record page. Create a rich-text precall summary of a patient’s recent medical history covering health conditions, diagnoses, appointments, treatment plans, notes from previous interactions, and more. This summarization not only reduces the manual effort required in reviewing comprehensive patient data but also enhances patient health outcomes by ensuring caregivers get a better understanding of patient’s health needs.
products:
  - Health
release: "264"
---
# Create a Patient Precall Summary with Einstein

As a caregiver, automate the preparation for patient visits with the built-in Draft Patient Precall Summary prompt template available on the patient account record page. Create a rich-text precall summary of a patient’s recent medical history covering health conditions, diagnoses, appointments, treatment plans, notes from previous interactions, and more. This summarization not only reduces the manual effort required in reviewing comprehensive patient data but also enhances patient health outcomes by ensuring caregivers get a better understanding of patient’s health needs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud and Einstein for Service or Einstein for Sales add-on license</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Health Cloud Einstein 1 Edition</strong></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d237969e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d237969e68 ">To create a patient precall summary:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d237969e68 ">
              <p>Care Plans Access permission set</p>
              <p>AND</p>
              <p>Health Cloud Foundation permission set</p>
              <p>AND</p>
              <p>Einstein for Service Innovations permission set </p>
              <p>AND</p>
              <p style="margin-bottom:0;">Manage Health Cloud user permission</p>
            </td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_important.png)

Important This tool uses generative AI, which is known to include inaccurate or harmful responses. Before using the generated summary, review the output for accuracy and safety. You assume responsibility for the output when creating the summary.

1. Go to the patient’s person account record page.
2. In the Einstein Summary section, click **Got It**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note You see the **Got It** button only the first time you access the Einstein Summary section.
3. Select **Draft Patient Precall Summary** and click **Generate**.
    
    Einstein analyzes your request and creates a precall summary based on the last eight weeks of the patient’s medical history. The summary covers health conditions, treatment and prognosis using goal assignment, assessments, appointments, and notes from previous interactions. The summary also includes care programs, care diagnosis, care barriers, care determinants, care episodes, care gaps, care observations, care plans, care requests, cases, and tasks.
    
    Einstein creates the precall summary based on the source information available in the patient records. If the relevant source information isn’t available, Einstein skips such details when generating the summary.

Use the generated precall summary when interacting with your patients. Use the Copy button to copy the precall summary for further use and reference.

#### See Also

- [_Salesforce Help_: Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai.htm&type=5&language=en_US)
- [_Salesforce Help_: Set Up Einstein Embedded AI for Health Cloud](https://help.salesforce.com/s/articleView?id=ind.hc_admin_einstein_embedded_ai.htm&type=5&language=en_US)
- [_Salesforce Help_: Einstein Summary](https://help.salesforce.com/s/articleView?id=ind.einstein_summary.htm&type=5&language=en_US)
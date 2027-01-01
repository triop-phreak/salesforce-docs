---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5d1b267da66bcdc969e53804bb16dd15307bafd95e85e66e69d80e5107e9219d
title: Create a Patient Assessment Email with Einstein
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_einstein_patient_assessment_email.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_einstein_patient_assessment_email.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 77568645fc27e46c5715055917c5e5fdd05dd65ca6493a893e11add21cacbc27
description: As a care coordinator or healthcare provider, improve patient engagement and healthcare outcomes by sending timely and personalized health-related communications to patients. Use the built-in Draft Patient Assessment Email prompt template that’s available on the patient account record page to create a rich-text email message that lists a patient's pending assessments. The email also includes the potential benefits of completing the assessments on time. This AI-generated solution sifts through vast medical content in a short time and presents the assessment information in a concise and consistent format for your patients.
products:
  - Health
release: "264"
---
# Create a Patient Assessment Email with Einstein

As a care coordinator or healthcare provider, improve patient engagement and healthcare outcomes by sending timely and personalized health-related communications to patients. Use the built-in Draft Patient Assessment Email prompt template that’s available on the patient account record page to create a rich-text email message that lists a patient's pending assessments. The email also includes the potential benefits of completing the assessments on time. This AI-generated solution sifts through vast medical content in a short time and presents the assessment information in a concise and consistent format for your patients.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud and Einstein for Service or Einstein for Sales add-on license</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Health Cloud Einstein 1 Edition</strong></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d173925e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d173925e68 ">To create a patient assessment email:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d173925e68 ">
              <p>Health Cloud Foundation permission set</p>
              <p>AND</p>
              <p>Einstein for Service Innovations permission set</p>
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
3. Select **Draft Patient Assessment Email** and click **Generate**.
    
    Einstein analyzes your request and creates an email that lists all of a patient's open assessments along with the potential benefits of completing them on time.
    
    Einstein creates the patient assessment email based on the source information available in the patient records. If the relevant source information isn’t available, Einstein skips such details when generating the content.

Use the Copy button to copy the generated email, customize it as per your needs, and then send it to the patient for their perusal.

#### See Also

- [_Salesforce Help_: Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai.htm&type=5&language=en_US)
- [_Salesforce Help_: Set Up Einstein Embedded AI for Health Cloud](https://help.salesforce.com/s/articleView?id=ind.hc_admin_einstein_embedded_ai.htm&type=5&language=en_US)
- [_Salesforce Help_: Einstein Summary](https://help.salesforce.com/s/articleView?id=ind.einstein_summary.htm&type=5&language=en_US)
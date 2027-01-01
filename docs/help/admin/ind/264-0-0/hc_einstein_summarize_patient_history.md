---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6cc62deb5b4a935074ad8a42a779fb377e950f77aa57b0fc6a69d5c68ae23410
title: Summarize Patient History with Einstein
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_einstein_summarize_patient_history.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_einstein_summarize_patient_history.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 08e3606ae2116133a44ad48edc809732988a4f0c1248cded89df483ace26c9b4
description: As a healthcare professional, use the built-in Summarize Patient History prompt template on the Patient Account record page to create a timely, rich-text summary of a patient’s complete profile and history without navigating multiple pages and tabs. Save time and improve productivity with the power of generative AI to analyze and condense large volumes of patient data stored across several Health Cloud objects. The informative summary helps you make informed clinical decisions by including patient information such as health conditions, medical procedures, medical history, allergies, and vaccinations.
products:
  - Health
release: "264"
---
# Summarize Patient History with Einstein

As a healthcare professional, use the built-in Summarize Patient History prompt template on the Patient Account record page to create a timely, rich-text summary of a patient’s complete profile and history without navigating multiple pages and tabs. Save time and improve productivity with the power of generative AI to analyze and condense large volumes of patient data stored across several Health Cloud objects. The informative summary helps you make informed clinical decisions by including patient information such as health conditions, medical procedures, medical history, allergies, and vaccinations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud and Einstein for Service or Einstein for Sales add-on license</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Health Cloud Einstein 1 Edition</strong></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d153938e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d153938e68 ">To summarize patient history:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d153938e68 ">
              <p>Action Plans permission set</p>
              <p>AND</p>
              <p>Care Plans Access permission set</p>
              <p>AND</p>
              <p>Health Cloud Foundation permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Einstein for
                Service Innovations permission set </p>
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
3. Select **Summarize Patient History** and click **Generate**.
    
    Einstein analyzes your request and summarizes the patient history. You see patient information such as health conditions, medical procedures, clinical encounters, clinical service requests, care observations, medication requests, allergies, and vaccinations.
    
    Einstein summarizes the patient history based on the source information available in the patient records. If the relevant source information isn’t available, Einstein skips such details when generating the summary.

Use the Copy button to copy the summarized patient history for further use and reference.

#### See Also

- [_Salesforce Help_: Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai.htm&type=5&language=en_US)
- [_Salesforce Help_: Set Up Einstein Embedded AI for Health Cloud](https://help.salesforce.com/s/articleView?id=ind.hc_admin_einstein_embedded_ai.htm&type=5&language=en_US)
- [_Salesforce Help_: Einstein Summary](https://help.salesforce.com/s/articleView?id=ind.einstein_summary.htm&type=5&language=en_US)
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d94e1082d10a86d7201e59ea03e03d069f65f42af357f3300bc65932abd28175
title: Set Up Voice to Form for the Field Service Mobile App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/mfs_voice_to_form_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.mfs_voice_to_form_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d6a8a03f2397ce319c8b601563c5555a25df62e6f23bbf9fb959546ce17cd8ae
description: Set up Voice to Form, so Field Service mobile users can use voice input to automatically fill out Data Capture forms.
products:
  - Field Service
release: "264"
---
# Set Up Voice to Form for the Field Service Mobile App

Set up Voice to Form, so Field Service mobile users can use voice input to automatically fill out Data Capture forms.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: The Field Service core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_important.png)

Important

To access the Field Service mobile app, users need the Field Service Mobile User license. To use Voice to Form users need the Agentforce for Field Service SKU license.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d22235e75">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d22235e75 ">To use Voice to Form and Field Service Einstein features</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d22235e75 ">Einstein Field Service User</td>

          </tr>
        </tbody>
      </table>

Before you begin the setup process, make sure the following conditions are met:

- Complete all the steps outlined in [Set Up Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&language=en_US) except the Data Cloud Setup. You don't need Data Cloud Setup for Voice to Form.
- Complete the steps outlined in [Build a Data Capture Flow](https://help.salesforce.com/s/articleView?id=service.mfs_data_capture_buildflow.htm&language=en_US).
- Mobile workers must be on the latest version of the Field Service Mobile App.

After setting up Data Capture, when saving your Data Capture flows, select LLM Targetable. We include an LLM Context field for every Data Capture component. The LLM Context field appears for all components, but has no effect at runtime for components that don't support Voice to Form. The maximum character length for LLM Context is 131,072 characters.

1. On the "Save the Flow" screen, click **Show Advanced**.
2. Select **LLM targetable**.
3. Save the flow.
    
    ![Modifiable Pre-Work Brief LLM Targetable](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/fs_pwb_llm_targetable.png)

To use Data Capture Voice to Form on the mobile app, mobile workers tap the microphone icon on the form and speak. The system intelligently captures information and populates the correct fields.

On Dynamic Data Capture forms, which reveal fields based on earlier answers, mobile workers speak all their inputs in a single session. Voice to Form reveals the hidden fields and maps each value to the correct field in the right order. To capture every value, mobile workers include answers to conditional follow-up questions, even for fields that aren't visible yet.

Voice to Form supports dictation in English, French, German, Italian, Japanese, and Spanish. To use Voice to Form in a language other than English, deploy a translated Data Capture flow for each language that you want to support, assign the translated flow to the relevant work order and ask your mobile workers to set their device's dictation language to the target language. Voice to Form uses the device's dictation language together with the flow's language to fill in the fields in that language.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_important.png)

Important When you speak, name the field you want to fill. For example, to complete a closing note, say "Set closing note to.." followed by the details. If you don't reference the field, Voice to Form can't generate a recommendation. If a form has separate fields for a person's name, such as First Name and Last Name, name each field and its value separately. For example, say "Set first name to Codey and last name to Smith" instead of "The customer's name is Codey Smith." Voice to Form can't reliably split a full name into separate first name and last name fields.

![Voice to Form mobile view with microphone icon.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/mfs_voicetoform_image1.png)
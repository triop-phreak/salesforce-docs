---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: af7c932f094959da6f38ca6326a1483dbeec8799783619940c4293e81211a1db
title: Create Quality Management Evaluation Forms in Multiple Languages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/workforce_mgmt_create_quality_management_evaluation_forms_in_multiple_languages.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.workforce_mgmt_create_quality_management_evaluation_forms_in_multiple_languages.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c312942274280a64c27c1685581919dd081f5d3b5e52ea8c71453720056cde8f
description: Create AI evaluation forms in multiple languages using Discovery Framework to evaluate customer interactions across global regions. Generate evaluation summaries and question responses directly in the selected language regardless of the language used in assessment questions, expanding multilingual quality assurance and maintaining consistent evaluation standards worldwide.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Create Quality Management Evaluation Forms in Multiple Languages

Create AI evaluation forms in multiple languages using Discovery Framework to evaluate customer interactions across global regions. Generate evaluation summaries and question responses directly in the selected language regardless of the language used in assessment questions, expanding multilingual quality assurance and maintaining consistent evaluation standards worldwide.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Supported Editions for Workforce Engagement Management.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d52431e54">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d52431e54 ">To create automated quality management evaluation forms:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d52431e54 ">Salesforce Supervisor</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/images/icon_note.png)

Note You can evaluate the quality management forms only in English, Spanish (Mexico), French, Portuguese (Brazil), and German. Selecting an unsupported language displays a validation error when building the form.

1. In the Service Console, select **Discovery Framework Assessment** and click **New**.
2. In the Select Discovery Framework Usage Type screen, select **Quality Management** from the Usage Type drop-down list, then click **Save**.
3. In the OmniScript Details section, configure these settings:
    
    - Name: Enter a unique name for the evaluation form (for example, Spanish eval form).
    - Type: Enter QM.
    - Sub Type: Enter a sub-type identifier (for example, Spanish).
    - Language: Select the target language from the drop-down list (for example, Spanish (Mexico)).
4. In the Question Set pane, filter or search assessment questions by category (for example, Script adherence).
5. Drag the target assessment questions from the Question Set list onto the form canvas.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/images/icon_note.png)
    
    Note The Language parameter defined on the form determines the language in which question responses and the evaluation summary are generated, even when assessment questions are drafted in English.
6. Click **Build OmniScript**.
7. Review the form structure in OmniScript Designer and activate the form.
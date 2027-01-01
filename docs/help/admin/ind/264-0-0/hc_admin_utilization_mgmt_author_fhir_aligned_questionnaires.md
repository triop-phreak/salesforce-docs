---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a00d2ddf571a062df9b46126a43254b1306e171496f286b90ec12a8cddcee422
title: Author FHIR-Aligned Questionnaires
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_utilization_mgmt_author_fhir_aligned_questionnaires.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_utilization_mgmt_author_fhir_aligned_questionnaires.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 87ca7bcc72ac427f60fba92b8a17ce1a13c5669f6c6a1babfd675797ea3bbd7a
description: Author questionnaires that follow FHIR standards as part of Documentation Templates and Rules (DTR). When you select the FHIR-Aligned Questionnaire usage type in Discovery Framework Designer, the updated component displays a section where you can add additional details to the Omniscript such as purpose, performer type, and display type.
products:
  - Health
release: "264"
---
# Author FHIR-Aligned Questionnaires

Author questionnaires that follow FHIR standards as part of Documentation Templates and Rules (DTR). When you select the FHIR-Aligned Questionnaire usage type in Discovery Framework Designer, the updated component displays a section where you can add additional details to the Omniscript such as purpose, performer type, and display type.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d195921e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d195921e68 ">To create an Omniscript form:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d195921e68 ">Omnistudio Admin</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, enter Assessment Questions, and then select **Assessment Questions**.
2. Change the list view to **All Assessment Questions**.
3. Click **Select Questions**.
4. Select **FHIR-Aligned Questionnaire** as the usage type.
5. Enter Omniscript details.
    1. In the Omniscript Details section, provide high-level metadata about your Omniscript such as Name, Language, Type, and SubType.
        
        The Type, SubType, and Language values combine to create a unique identifier that becomes the name of a compiled Omniscript Lightning web component. For example, an Omniscript in which Type=account, SubType=Create, and Language=English generates an LWC named accountCreateEnglish.
6. Enter additional details of the questionnaire such as the performer type, purpose, and display type.
7. Create the steps in your form.
    
    Steps correspond to the questions in your form. You can group multiple questions in a single step. Also, you can create multiple steps in a single form.
    
    1. To create a step, click **Add Step**.
    2. To change the step title, click the edit icon on the step header, enter the step name, and then press Enter.
8. Search for questions, and then add them. You can only add assessment questions whose data types are supported by the FHIR-Aligned Questionnaire usage type. The supported data types are:
    
    - boolean
    - decimal
    - integer
    - date
    - datetime
    - time
    - string
    - text
    - url
    - attachment
    - choice
    - open-choice
    
    The search engine looks for matches to the search term across assessment question records and assessment question version records. This table lists the searchable fields for the Assessment Question and Assessment Question Version objects.
    
     
    | Object | Searchable fields |
    | --- | --- |
    | Assessment Question | Developer Name |
    | Assessment Question Version | Question Text, Description, Response Values, Additional Information. |
9. On the page header, click **Build Omniscript**.

After you build the Omniscript, you can add review details such as the last reviewed date, approval date, and publisher.
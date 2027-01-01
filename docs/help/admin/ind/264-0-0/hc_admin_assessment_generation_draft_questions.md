---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 40e8cb61cd6a5ab84378dcb6e1227bd612031486b03db5560a62afe9d0fc1c00
title: Draft Assessment Questions With Assessment Generation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_assessment_generation_draft_questions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_assessment_generation_draft_questions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e3c2516176a03e734eb06f9671390a9476fd194bdfdf19046a2a78bce81670bd
description: Transform how you deal with assessments with the help of Assessment Generation’s precise document analysis and intricate detail extraction. Start or expand your library of assessments by automatically generating assessment questions from a source document in PDF or DOCX format. Depending on your business needs, you can quickly consolidate these questions into a standardized or customized assessment.
products:
  - Health
release: "264"
---
# Draft Assessment Questions With Assessment Generation

Transform how you deal with assessments with the help of Assessment Generation’s precise document analysis and intricate detail extraction. Start or expand your library of assessments by automatically generating assessment questions from a source document in PDF or DOCX format. Depending on your business needs, you can quickly consolidate these questions into a standardized or customized assessment.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d153731e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d153731e60 ">To create draft questions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d153731e60 ">Generative AI Assessment Questions</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_important.png)

Important This tool uses generative AI, which is known to include inaccurate or harmful responses. Before using the generated questions, review the output for accuracy and safety. You assume responsibility for the output when creating assessments using the generated questions.

Comply with healthcare regulations by confirming that the source document doesn’t include any personally identifiable information (PII). Also, you have the final say about the generated questions because you can always review, update, and delete questions to meet healthcare standards before consolidating them under an assessment form.

1. From the App Launcher, find and select **Assessment Question Source Document** or **Assessment Question**.
2. Click **Draft Questions with Einstein**.
3. Upload the PDF or DOCX file.
4. Select the checkbox to confirm that the file doesn’t contain PII and click **Next**.
    
    Einstein generative AI generates the draft questions from the document and creates an Assessment Question and Assessment Question Version record for each question. Einstein creates an Assessment Question Source Document record for the document. You also receive an in-app notification when Salesforce completes creating the questions.
    
    You can see a preview of the uploaded document and the generated draft questions.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note In some cases, source documents with images and tables generate inaccurate questions.
5. Review each draft question for the text, response values, category, and data type.
6. To update the question information, click **Edit** and make the necessary changes.
7. To delete a question, click **Delete** and confirm your action.
    
    Salesforce deletes the Assessment Question and Assessment Question Version record of the selected question.
8. If you want to add more questions in addition to the generated ones, click **Add Question** and specify the details.
9. After you’ve reviewed the questions, click **Save and Activate**.
    
    Salesforce updates the status of the Assessment Question Source Document record to Completed.
    
    Share feedback about the output using the thumbs up and thumbs down buttons. You can also provide feedback as to why the output wasn’t helpful. Thumbs responses and additional feedback are shared only with Salesforce.

Now that the assessment questions are ready for use, you can easily create assessment question sets and question forms with the help of Discovery Framework. Take a step further and use OmniScript Designer to build the layout and branching logic of the form, preview the form, and activate and deploy the form.

Your users can then use the assessments to analyze a patient's health and improve their health outcomes.

#### See Also

- [_Salesforce Help_: Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai.htm&type=5&language=en_US)
- [_Salesforce Help_: Discovery Framework and Assessments](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_setup_and_configure_discovery_framework.htm&type=5&language=en_US)
- [_Salesforce Help_: Considerations for Working with Discovery Framework](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_considerations_for_creating_questions.htm&type=5&language=en_US)
- [_Salesforce Help_: Provide Assessments to Analyze a Patient's Health](https://help.salesforce.com/s/articleView?id=ind.provide_assessments_to_analyze_patient_s_health.htm&type=5&language=en_US)
- [_Salesforce Help_: Omniscript Designer](https://help.salesforce.com/s/articleView?id=xcloud.os_omniscript_designer_overview_8438.htm&type=5&language=en_US)
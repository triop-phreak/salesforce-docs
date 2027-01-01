---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 54170681f0651cac86a89452882aa5a7cb39cc80a892e34f457b5536e7a5c63e
title: Create Custom Extraction Templates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_document_ai_custom_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_document_ai_custom_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cf882dc5ab523e9d38a6c0ec51bcdc9264ccca0aaf1ec9eeaa5d9362bd97eda3
description: Create extraction templates tailored to your organization's specific document types and business requirements. Define what information Document AI extracts by setting up context definitions with nodes (objects) and attributes (fields) for your unique document structure. Capture data from sources such as physician summaries or referral documents, including demographic information, care instructions, identified risks, or medication details. Define mappings to ensure Document AI maps the extracted information accurately to the Health Cloud data model.
products:
  - Health
release: "264"
---
# Create Custom Extraction Templates

Create extraction templates tailored to your organization's specific document types and business requirements. Define what information Document AI extracts by setting up context definitions with nodes (objects) and attributes (fields) for your unique document structure. Capture data from sources such as physician summaries or referral documents, including demographic information, care instructions, identified risks, or medication details. Define mappings to ensure Document AI maps the extracted information accurately to the Health Cloud data model.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with the Health Cloud and
                Agentforce for Health Cloud add-on licenses</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d68862e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d68862e68 ">To create extraction templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d68862e68 ">Document AI permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d68862e68 ">To create context definitions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d68862e68 ">Context Service Admin</td>

          </tr>
        </tbody>
      </table>

1. [Create a context definition](https://help.salesforce.com/s/articleView?id=ind.context_service_create_context_definitions.htm&language=en_US&type=5) to define the objects and fields that structure how data is extracted and stored from a document.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_important.png)
    
    Important When you add an attribute for a field that has a lookup relationship, always set the attribute data type to reference.
    
    **Multiple lookups to one object**: If an object includes multiple lookup fields that reference the same target object, define each field as a separate attribute. For example, the Clinical Service Request object includes the Patient, Requester, and Performer fields, and all three fields reference the Account object. Create three distinct attributes that reference the Account object. Give each field a clear, role-based name to accurately reflect its purpose.
    
    **Polymorphic lookups**: If a field references multiple target objects, define one attribute for each possible referenced object. For example, the Clinical Service Request Detail object includes the Detail Record field, which can reference the Care Plan, Service Request object, the Medication Request object, or the Healthcare Facility object. Create separate attributes, such as CarePlan, ServiceRequest, MedicationRequest, and HealthcareFacility, and set each attribute to reference its corresponding object to ensure accurate extraction and mapping.
2. To make sure that your objects and fields are updated with the right input data, Salesforce objects, or context definition objects, [create a mapping structure for your context definition](https://help.salesforce.com/s/articleView?id=ind.context_service_add_context_mapping.htm&type=5&language=en_US).
3. In Setup, find and select **Document AI for Health**.
    
    Make sure that Document AI for Health is turned on.
4. Click **Create Extraction Template**.
5. Enter a name and a description for the template.
6. Select the Large Language Model (LLM) you want to use for document extraction.
7. To specify when extraction data is flagged for an additional manual review, enter a low confidence score value between 0 and 99.
    
    For example, if you set the low confidence score to 80, any extracted field with a confidence score below 80 is flagged.
8. Save your changes.
9. (Optional) In the Customize Your Extraction Process with Flows section, select execution flows for post-transform and post-save actions.
    - To run a flow after data is transformed, select a flow to run after the transformation step is complete.
    - To run a flow after data is saved, select a flow to run after the save step is complete.
10. On the Configuration tab, select a context definition and a context mapping you want to use for the extraction.
    
    The list of objects and fields appears. Review the prompts that the LLM uses to extract each field. Make sure the prompts accurately describe the information you want captured.
11. To validate the prompts, go to the Playground tab, upload a file, and view extraction results in the Extraction Preview tab.
    
    Verify that the prompts align with your structure and revise them, if necessary.
12. Save your changes and activate the template.

The extraction templates that you create appear in the Extraction Templates table on the setup page of Document AI for Health. The Status column shows whether a template is active or inactive. Activate a template before you use it to extract data. Standard templates are always active.

#### See Also

- [_Salesforce Help_: Customize Context Definition for Document Extraction](https://help.salesforce.com/s/articleView?id=ind.hc_admin_disease_surveillance_idp_customize_context_definition.htm&language=en_US)
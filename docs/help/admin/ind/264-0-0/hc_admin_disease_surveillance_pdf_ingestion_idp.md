---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7027a3e46f3e45d2b91b73b6e7df3d017af54c0cfb3e67f35866198b2ba5ca78
title: Document AI for Health
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_disease_surveillance_pdf_ingestion_idp.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_disease_surveillance_pdf_ingestion_idp.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 46467c2f5943039d6bce59e29e1c76f273a2485500819a02a02c4945ccfb7b5a
description: Leverage the Document AI for Health with generative AI capabilities to automatically extract data from PDFs, such as patient health details from lab reports or disease definitions from external health authorities, and map the data to Health Cloud objects. Create custom templates for your organization’s use cases and enable batch processing for multiple files to lower administrative overhead and speed up processing times. Enhance data accuracy and minimize errors by reducing manual data entry efforts. Ensure timely and consistent data capture, and scale operations efficiently as your document volumes grow. Match each document to the right template automatically, so teams spend less time choosing templates and avoid extracting the same file more than once. Act on a single urgent document, or process a high volume of documents together. Extract files that stay in Amazon S3, without copying them into Salesforce first.
products:
  - Health
release: "264"
---
# Document AI for Health

Leverage the Document AI for Health with generative AI capabilities to automatically extract data from PDFs, such as patient health details from lab reports or disease definitions from external health authorities, and map the data to Health Cloud objects. Create custom templates for your organization’s use cases and enable batch processing for multiple files to lower administrative overhead and speed up processing times. Enhance data accuracy and minimize errors by reducing manual data entry efforts. Ensure timely and consistent data capture, and scale operations efficiently as your document volumes grow. Match each document to the right template automatically, so teams spend less time choosing templates and avoid extracting the same file more than once. Act on a single urgent document, or process a high volume of documents together. Extract files that stay in Amazon S3, without copying them into Salesforce first.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col style="width:100%">
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and
              <strong>Unlimited</strong> Editions with Agentforce for Health Cloud add-on
              license.
            </p>
          </td>

        </tr>
      </tbody>
    </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note Extracting one document consumes Data Cloud credits and does not consume Flex Credits. Extracting many documents in a batch consumes Flex Credits and Data Cloud credits. After Data Cloud billing changes from Data Cloud credits to Flex Credits, both ways consume Flex Credits.

You can also run document extraction with the [Extract Document Data (POST)](https://developer.salesforce.com/docs/atlas.en-us.health_cloud_object_reference.meta/health_cloud_object_reference/connect_resources_extract_document_data.htm) API.

Document extraction uses Intelligent Document Processing. For file size, page, and API limits, see [Data 360 Limits and Guidelines](https://help.salesforce.com/s/articleView?id=data.c360_a_limits_and_guidelines.htm&type=5&language=en_US).

Users review extracted objects in the Extracted Objects and Relations section. They can search the list, use the **All** and **Needs Review** tabs, and map extracted data to an existing record.

Before you set up Document AI for Health, complete these prerequisites.

- [Turn On Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&type=5&language=en_US)
- [Enable Einstein for Health Cloud](https://help.salesforce.com/s/articleView?id=ind.hc_admin_einstein_embedded_ai_enable.htm&type=5&language=en_US)
- [Enable Disease Surveillance](https://help.salesforce.com/s/articleView?id=ind.hc_admin_enable_disease_surveillance.htm&type=5&language=en_US)
- To preview the PDFs instead of downloading them, in setup, find and select **File Upload and Download Security**, and set the PDF extension configuration to Execute in browser.

- **[Set Up Document AI for Health](https://help.salesforce.com/s/articleView?id=ind.hc_admin_disease_surveillance_set_up_pdf_ingestion_idp.htm&release=264.0.0&type=5)**  
    Enable users to automate data extraction from PDFs and map the data directly to Health Cloud objects. Give users faster, more accurate extraction, including automatic template matching and the option to process one document or many.
- **[Batch Document AI](https://help.salesforce.com/s/articleView?id=ind.hc_admin_disease_surveillance_idp_batch_processing.htm&release=264.0.0&type=5)**  
    Extract data from multiple files simultaneously to scale high-volume document processing. Batch processing minimizes manual data entry, speeds up review times, and makes sure teams have quick access to essential case information. Clear high-volume intake without extracting the same file more than once, and keep investigations moving while source files stay in the folders your organization already uses.
- **[Customize Context Definition for Document Extraction](https://help.salesforce.com/s/articleView?id=ind.hc_admin_disease_surveillance_idp_customize_context_definition.htm&release=264.0.0&type=5)**  
    Your case intake specialists can adapt Document AI for Health for their specific requirements. Customize a standard context definition to inherit all core components, such as nodes, attributes, and mappings, and extend the context definition based on your requirements by adding custom components. Support unique use cases by making sure that no critical data is missed during PDF extraction, which strengthens overall disease data management.
- **[Create Custom Extraction Templates](https://help.salesforce.com/s/articleView?id=ind.hc_admin_document_ai_custom_template.htm&release=264.0.0&type=5)**  
    Create extraction templates tailored to your organization's specific document types and business requirements. Define what information Document AI extracts by setting up context definitions with nodes (objects) and attributes (fields) for your unique document structure. Capture data from sources such as physician summaries or referral documents, including demographic information, care instructions, identified risks, or medication details. Define mappings to ensure Document AI maps the extracted information accurately to the Health Cloud data model.
- **[Use Document AI for Health](https://help.salesforce.com/s/articleView?id=ind.hc_disease_surveillance_intelligent_doc_processing_agentforce.htm&release=264.0.0&type=5)**  
    Leverage the generative AI capabilities of Document AI for Health to automatically extract data from PDFs, such as lab reports and disease definitions, and convert it into structured Health Cloud records. Focus on critical tasks by reducing manual data entry efforts, and ensure consistent case intake and disease data management, facilitating faster follow-up and investigation. Resolve an urgent document right away, or clear a large intake backlog by processing many documents together. Spend less time choosing a template, and work from files that already live in Amazon S3 without downloading and uploading them again.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 69931d035cbefd2bfb0ef64cf1241a4fc159066fb15ea83e28e94b26aad37381
title: Use Document AI for Health
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_disease_surveillance_intelligent_doc_processing_agentforce.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_disease_surveillance_intelligent_doc_processing_agentforce.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7469d9d0c7fdf4633af1306d7798a40a0e2846e36308cdb0d41ce6a051ac16dc
description: Leverage the generative AI capabilities of Document AI for Health to automatically extract data from PDFs, such as lab reports and disease definitions, and convert it into structured Health Cloud records. Focus on critical tasks by reducing manual data entry efforts, and ensure consistent case intake and disease data management, facilitating faster follow-up and investigation. Resolve an urgent document right away, or clear a large intake backlog by processing many documents together. Spend less time choosing a template, and work from files that already live in Amazon S3 without downloading and uploading them again.
products:
  - Health
release: "264"
---
# Use Document AI for Health

Leverage the generative AI capabilities of Document AI for Health to automatically extract data from PDFs, such as lab reports and disease definitions, and convert it into structured Health Cloud records. Focus on critical tasks by reducing manual data entry efforts, and ensure consistent case intake and disease data management, facilitating faster follow-up and investigation. Resolve an urgent document right away, or clear a large intake backlog by processing many documents together. Spend less time choosing a template, and work from files that already live in Amazon S3 without downloading and uploading them again.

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
              <strong>Unlimited</strong> Editions of Health Cloud with Agentforce for Health Cloud
              license
            </p>
          </td>

        </tr>
      </tbody>
    </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note Document AI for Health processes up to 20 pages in each extraction. For a longer file, enter a page range of 20 pages or fewer.

Batch processing extracts up to 60 documents in each run. Extraction also follows the limits in [Document AI Guidelines and Limits](https://help.salesforce.com/s/articleView?id=data.c360_a_limits_and_guidelines.htm&type=5&language=en_US).

After extraction, review the results in the Extracted Objects and Relations section on the document extraction record. Use the search field to find an extracted object, or select the **All** or **Needs Review** tab. Map extracted data to an existing record when the extracted object matches a record that is already in Health Cloud.

- **[Automate Patient Case Intake by Using Document AI for Health](https://help.salesforce.com/s/articleView?id=ind.hc_disease_surveillance_automate_patient_case_intake_idp.htm&release=264.0.0&type=5)**  
    Extract data from a lab report using the Document Extraction Request object to create structured case records. Review and update the extracted information as needed to ensure accuracy and correct mapping to Health Cloud objects. Finally, save the records to support faster investigations and timely follow ups.
- **[Batch Document AI for Health](https://help.salesforce.com/s/articleView?id=ind.hc_disease_surveillance_idp_batch_processing.htm&release=264.0.0&type=5)**  
    Efficiently manage large volumes of data and focus on critical investigations by automating the extraction of multiple healthcare files simultaneously. Reduce manual workload, accelerate decision-making, and ensure quick access to essential case information by using Batch Document AI for Health. Reduce the time spent opening files one by one, and get case information into Health Cloud while the documents are still arriving.
- **[Create a Disease Surveillance Catalog](https://help.salesforce.com/s/articleView?id=ind.hc_disease_surveillance_create_disease_surveillance_catalog.htm&release=264.0.0&type=5)**  
    Import disease definitions from PDF files published by health authorities, extract the key details, and review the populated information for accuracy. Save the extracted information to create structured disease definition records and build an up-to-date catalog that aligns with your organization's needs.
- **[Use Custom Templates to Extract Documents](https://help.salesforce.com/s/articleView?id=ind.hc_admin_document_ai_use_custom_template.htm&release=264.0.0&type=5)**  
    Leverage custom extraction templates to meet your organization's specific business requirements. Capture the right data from health documents by using templates designed for your workflows. Extract data from health documents and map it to the Health Cloud data model to deliver trusted, high quality data that support effective public health surveillance and decision-making.
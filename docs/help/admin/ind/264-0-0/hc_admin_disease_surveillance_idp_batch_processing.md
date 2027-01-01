---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 42189870fbfe48d9f38b54fd40458eff2ae3ae84813394ff2391c4ec193ef86d
title: Batch Document AI
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_disease_surveillance_idp_batch_processing.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_disease_surveillance_idp_batch_processing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7227d35685dbe9c8cad190ad0aedcfbf7c09b9c4fc967f08f8dcf3c0d4a609f8
description: Extract data from multiple files simultaneously to scale high-volume document processing. Batch processing minimizes manual data entry, speeds up review times, and makes sure teams have quick access to essential case information. Clear high-volume intake without extracting the same file more than once, and keep investigations moving while source files stay in the folders your organization already uses.
products:
  - Health
release: "264"
---
# Batch Document AI

Extract data from multiple files simultaneously to scale high-volume document processing. Batch processing minimizes manual data entry, speeds up review times, and makes sure teams have quick access to essential case information. Clear high-volume intake without extracting the same file more than once, and keep investigations moving while source files stay in the folders your organization already uses.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions of Health Cloud with the Agentforce for Health Cloud license</td></tr></tbody></table>

When Auto-Identify Templates is on and more than one active template uses the same folder, the run matches each new file to one template. Each file is processed once, and one Document Extraction Request is created. If no template matches, the request is unidentified.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note Batch extraction consumes Flex Credits and Data Cloud credits. Sequential extraction does not consume Flex Credits. After Data Cloud billing changes from Data Cloud credits to Flex Credits, sequential extraction consumes Flex Credits as well.

Document extraction uses Intelligent Document Processing. For extraction limits, see [Data 360 Limits and Guidelines](https://help.salesforce.com/s/articleView?id=data.c360_a_limits_and_guidelines.htm&type=5&language=en_US).

- **[Create a Template for Batch Processing](https://help.salesforce.com/s/articleView?id=ind.hc_admin_disease_surveillance_enable_batch_processing_lab_reports.htm&release=264.0.0&type=5)**  
    Create a batch processing template by using standard or custom templates to automate high-volume file data extraction. Configure execution schedules, specify source folders for file uploads, and define setup details that maximize processing efficiency.
- **[Schedule a Batch Job For Batch Processing](https://help.salesforce.com/s/articleView?id=ind.hc_admin_disease_surveillance_schedule_batch_job_doc_processing.htm&release=264.0.0&type=5)**  
    To automatically process the PDF documents uploaded into your designated folder, schedule the DocumentAI.BatchProcessor Apex class. After the documents are processed, the extracted output becomes available in the Document Extraction Request object.
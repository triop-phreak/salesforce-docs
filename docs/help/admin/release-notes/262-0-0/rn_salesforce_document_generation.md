---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 18dca30a319b4f807fb3e9a87f4c4a1dcc2002939c3ddb175e3f83db29a274c6
title: Salesforce Document Generation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_salesforce_document_generation.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_salesforce_document_generation.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4ded3dca3db416afb50b16e08425f5adc7eb514d205f42c7530ff2a5f524c6dc
description: Represent complex business data with hierarchical bundles and grouped data. Protect documents and indicate their status with dynamic text watermarks. Navigate long documents efficiently with automatically updated tables of contents for DOCX and PDF outputs. Generate and preview documents from record pages and flows by using the Generate Document component. Add requests to active document generation batches without restarting batch jobs.
products:
  - Cross Cloud
release: "262"
---
# Salesforce Document Generation

Represent complex business data with hierarchical bundles and grouped data. Protect documents and indicate their status with dynamic text watermarks. Navigate long documents efficiently with automatically updated tables of contents for DOCX and PDF outputs. Generate and preview documents from record pages and flows by using the Generate Document component. Add requests to active document generation batches without restarting batch jobs.

- **[Generate Documents with Hierarchical Bundles and Grouped Data](https://help.salesforce.com/s/articleView?id=release-notes.rn_sf_docgen_heirarchicalbundles_and_grouped_data.htm&release=262.0.0&type=5)**  
    Transform data to capture hierarchical relationships, groupings, and calculated values in generated documents. For example, build nested product bundles and organize quote line groups with their associated line items for a clearer document output. Apply grouping logic, such as grouping by selling model, price range, or quantity conditions, to present data in meaningful sections. Apply formulas to derive calculated values. Improve document accuracy by using Context Services and Data Processing Engine (DPE) to process large datasets.
- **[Protect and Categorize Documents with Dynamic Watermarking](https://help.salesforce.com/s/articleView?id=release-notes.rn_sf_docgen_dynamic_watermarking.htm&release=262.0.0&type=5)**  
    Protect your documents and indicate their status by adding dynamic text watermarks during the document generation process. Automatically label documents as Draft, Internal Only, or with specific record data, and reduce the risk of unauthorized sharing or the accidental use of obsolete versions. This feature is available only for simple text.
- **[Navigate Complex Documents with an Automated Table of Contents](https://help.salesforce.com/s/articleView?id=release-notes.rn_sf_docgen_toc.htm&release=262.0.0&type=5)**  
    Deliver a superior reading experience by automatically updating accurate, clickable tables of contents (ToC) for your DOCX and PDF documents. The automated ToC eliminates manual formatting by recognizing document hierarchies and calculates page numbers after data merging and dynamic content expansion.
- **[Generate Documents from Record Pages and Flows](https://help.salesforce.com/s/articleView?id=release-notes.rn_sf_docgen_generate_document_component.htm&release=262.0.0&type=5)**  
    Generate and preview documents directly from record pages or flows by using the Generate Document Lightning Web Component. Add the component to a Lightning record page to generate and attach Microsoft Word, Microsoft PowerPoint, and PDF documents. Simplify setup, remove Omnistudio licensing dependencies, and extend document generation to more UI-driven use cases. This component supports merging up to 10 PDF files.
- **[Add Document Generation Process Requests to Active Batches](https://help.salesforce.com/s/articleView?id=release-notes.rn_sf_docgen_add_docgen_while_batch_runs.htm&release=262.0.0&type=5)**  
    Add Document Generation Process (DGP) requests to a Document Generation Batch Process (DGBP) even after the batch starts running. Continue updating batches in New, In Progress, or Queued status without waiting for the batches to complete. This enhancement provides flexibility for large or evolving workloads, and it reduces the requirement to recreate batches. You can’t update a DGBP with additional DGPs after the batch status changes to completed. Previously, you could only update batches in the new state.
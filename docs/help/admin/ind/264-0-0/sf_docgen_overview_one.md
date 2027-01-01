---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ec1186d47d722c86f527632fed7b56a948c5002b45fdeddc0c824d810b211743
title: Salesforce Document Generation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_docgen_overview_one.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_docgen_overview_one.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5ba70e0bdf36d20544f5a9a06ea18964d593040cc896fab556bbd9d7b0aacafb
description: With Salesforce Document Generation, you can generate documents directly on the Salesforce Platform without a managed package. Design templates, set up permissions, and generate documents using Salesforce data. Embed dynamic content such as images, hyperlinks, and field values. Salesforce Document Generation supports batch processing, server-side generation, and options for troubleshooting blocked or failed requests. Licensing, permission sets, and configuration steps play a key role in enabling these features effectively.
products:
  - Salesforce Document Generation
release: "264"
---
# Salesforce Document Generation

With Salesforce Document Generation, you can generate documents directly on the Salesforce Platform without a managed package. Design templates, set up permissions, and generate documents using Salesforce data. Embed dynamic content such as images, hyperlinks, and field values. Salesforce Document Generation supports batch processing, server-side generation, and options for troubleshooting blocked or failed requests. Licensing, permission sets, and configuration steps play a key role in enabling these features effectively.

### Required Editions

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation_salesforce-264-0-0-production-enus/7e43c5a4-2853-432a-a8cf-df96d1011ebb/images/icon_note.png)

Note Note: If you're using the Omnistudio managed package runtime permission sets, see [Omnistudio Document Generation](https://help.salesforce.com/s/articleView?id=ind.doc_gen_foundation_document_generation_overview_389381.htm&type=5&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Salesforce Document Generation standardizes document creation within Salesforce, reducing the reliance on managed packages for standard functionality. It uses the Design Document Template and requires the DocGen Designer permission set. You can create templates in .docx and .pptx formats, with support for server-side generation, custom fonts, and template import and export between orgs. Notably, this functionality works independently of the Omnistudio (OS), Industries Communications, Media, Energy & Utilities (CME), Insurance (INS), and Vlocity Government (PS) managed packages.

- **[Salesforce Document Generation Release Notes](https://help.salesforce.com/s/articleView?id=ind.sf_docgen_release_notes.htm&release=264.0.0&type=5)**  
    The Salesforce Document Generation release notes are part of the Salesforce Revenue Management Release Notes section.
- **[What can you do with Salesforce Document Generation?](https://help.salesforce.com/s/articleView?id=ind.sf_docgen_what_can_you_do_three.htm&release=264.0.0&type=5)**  
    Salesforce Document Generation enables the creation of various documents, such as contracts, proposals, quotes, and reports directly within Salesforce. Templates built in Microsoft Word (.docx) or PowerPoint (.pptx) serve as the foundation, incorporating data from any JSON-based source, including Salesforce objects. The generated documents can be converted into PDF format, and multiple PDFs can be merged into one using the merge feature. Document Generation operates using the standard runtime permission sets.
- **[Personas and Permission Set Licenses for Salesforce Document Generation](https://help.salesforce.com/s/articleView?id=ind.sf_docgen_who_can_use_four.htm&release=264.0.0&type=5)**  
    Multiple users can leverage Salesforce Document Generation, depending on their roles and the specific features being used. Permission set licenses give users incremental access to features that aren't included in their user licenses. Users can be assigned any number of permission set licenses. Personas define what different types of users can do with Salesforce Document Generation. Each persona is mapped to specific responsibilities and permission sets that determine the level of access a user has.
- **[Omnistudio Requirement for Salesforce Document Generation](https://help.salesforce.com/s/articleView?id=ind.sf_docgen_requirements_two.htm&release=264.0.0&type=5)**  
    Managed packages like Omnistudio offer standard capabilities, including a template designer, server-side and client-side generation, and support with Omniscripts and Integration Procedures.
- **[Compare Salesforce Document Generation with Managed Package Document Generation](https://help.salesforce.com/s/articleView?id=ind.sf_docgen_comparison_managed_packages_five.htm&release=264.0.0&type=5)**  
    Salesforce Document Generation refers to a core-supported feature that eliminates the need for managed packages. Use the Design Document Template feature in Salesforce, for designing and generating documents from templates in Microsoft Word, and Microsoft PowerPoint formats without a managed package. To use the template designer, you must have the DocGen Designer PSL.
- **[Compare Salesforce Document Generation and Omnistudio Document Generation](https://help.salesforce.com/s/articleView?id=ind.sf_docgen_comparison_with_omnistudio_docgen_six.htm&release=264.0.0&type=5)**  
    Both document generation methods use the same Salesforce platform and licenses, and share several standard features.
- **[Understand Document Builder and Document Generation in Salesforce](https://help.salesforce.com/s/articleView?id=ind.sf_docgen_understand_doc_builder_and_doc_generation.htm&release=264.0.0&type=5)**  
    Salesforce offers multiple ways to generate documents from data, each suited for different use cases and product areas. Understanding these capabilities is crucial for selecting the right tool for your specific business needs. The two primary capabilities are Document Builder (Doc Builder) and Document Generation (DocGen).
- **[Identify Your Document Generation Type](https://help.salesforce.com/s/articleView?id=ind.sf_docgen_document_generation_types_seven.htm&release=264.0.0&type=5)**  
    Learn how to recognize whether you're using client-side, server-side Document Generation 1.0, or 2.0 by reviewing your Salesforce settings, and the properties of your generated pdf documents. Understanding your current document generation mode is essential for optimizing your document creation process and adhering to any limitations.
- **[Metering and Throttling in Salesforce Document Generation](https://help.salesforce.com/s/articleView?id=ind.sf_docgen_metering_and_throttling.htm&release=264.0.0&type=5)**  
    Metering measures resource utilization levels and throttling controls resource access and use based on defined rules.
- **[Set Up Salesforce Document Generation](https://help.salesforce.com/s/articleView?id=ind.sf_docgen_set_up_salesforce_docgen_nine.htm&release=264.0.0&type=5)**  
    Turn on the server-side setting to enable asynchronous document generation, which supports large or batch-generated documents. Also, turn on the Design Document Templates in Salesforce setting to create DOCX, PPT, and Microsoft 365 Word templates with dynamic tokens. When this setting is turned on, Salesforce automatically creates the Docgen Document Template Library if it doesn't already exist. Finally, provide access for users by assigning the Document Generation permission set.
- **[Document Management in Salesforce](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_document_management_in_salesforce.htm&release=264.0.0&type=5)**  
    Design and create document templates directly in Salesforce without needing the Omnistudio managed package. Use an Omniscript to automate the document generation process. This method simplifies the process of generating various types of documents and eliminates the need to install additional packages.
- **[Dynamic Content Rendering During Server-Side Document Generation](https://help.salesforce.com/s/articleView?id=ind.sf_docgen_dynamic_content_rendering_thirteen.htm&release=264.0.0&type=5)**  
    Elevate your server-side generated documents by integrating dynamic images, hyperlinks, and rich text. This functionality empowers you to produce more interactive and informative outputs by embedding visual elements such as product visuals and charts, providing direct access to web resources through dynamic URLs, and presenting formatted information with varied fonts and styles. To incorporate this dynamic content into your DOCX and PDF outputs, utilize specific token formats: {{IMG\_<imagetokenname>}} for images, {{HYP\_<hyperlinktokenname>}} for hyperlinks, and {{RTB\_<richtexttokenname>}} for rich text. By leveraging these features, you can generate sophisticated and contextually rich documents on the server side.
- **[Salesforce Document Generation Batch Process](https://help.salesforce.com/s/articleView?id=ind.sf_docgen_document_generation_batch_process.htm&release=264.0.0&type=5)**  
    The Document Generation Batch Process feature allows you to group and manage many single document generation process requests, all under a unique batch document generation ID.
- **[Document Generation with Omniscript](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_document_generation_with_omniscript.htm&release=264.0.0&type=5)**  
    Customize the Single Doc Core - DOCX Serverside (LWC) Omniscript within the docGenerationSample/CoreSingleDocxLWC type to generate documents from Microsoft Word DOCX or PowerPoint PPTX templates. Use Lightning Web Components (LWC) within the Omniscript to streamline the creation and management of contract documents. You can use this Omniscript only with server-side document generation feature.
- **[Generate Documents by Using the Generate Document Component](https://help.salesforce.com/s/articleView?id=ind.sf_docgen_generate_doc_lwc_overview.htm&release=264.0.0&type=5)**  
    Generate and preview documents from a Salesforce record page or Screen Flow by using a reusable component that doesn’t require an Omnistudio license. The Generate Document component is a standalone Lightning Web Component (LWC) that uses configured templates and data mappings to generate documents. Add the component to Lightning record pages or invoke it from Screen Flow. It removes the dependency on Omniscript and supports standard Salesforce implementations.
- **[Salesforce Document Generation Utilities](https://help.salesforce.com/s/articleView?id=ind.sf_docgen_salesforce_document_generation_utilities_seventeen.htm&release=264.0.0&type=5)**  
    Salesforce Document Generation Utilities provide tools to help manage and optimize the document generation process. These utilities include the Document Generation Process Cleaner Utility, which permanently deletes old document generation process records and associated data to free up storage space. This utility uses specific Apex classes that can be created and run in the Developer Console to clean up records within a defined timeframe. Additionally, Salesforce offers a feature to run a scheduled job to terminate long-running document generation requests, ensuring system performance by automatically canceling requests that exceed a specified time limit. These utilities help administrators maintain an efficient and performant document generation environment.
- **[Salesforce Document Generation Sample Apex Codes](https://help.salesforce.com/s/articleView?id=ind.sf_docgen_salesforce_document_generation_sample_apex_codes_eleven.htm&release=264.0.0&type=5)**  
    These Apex code samples demonstrate how to automate and manage document generation in Salesforce. They cover key tasks like server-side and batch document generation, as well as handling blocked requests by retrying them. Tools like the DocGenRetryBlockedBatch class help developers and admins customize and streamline document-related processes.
- **[Salesforce Document Generation Troubleshooting Reference](https://help.salesforce.com/s/articleView?id=ind.sf_docgen_troubleshooting_ref.htm&release=264.0.0&type=5)**  
    Use this table to identify common issues with Salesforce Document Generation, what they mean, and how to fix them.
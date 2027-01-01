---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 59c98eff8ce986787e359a8018cb906f9e22bc8e9d6e168dc2da8f732e8b1127
title: Content and Knowledge Harmonization
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_harmonize_content_for_consistent_viewing.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_harmonize_content_for_consistent_viewing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c76950a3f211e74cc60b790a488549d6e252ffc0c359b4c8155aa4e16fe9e500
description: Use Harmonization to transform knowledge articles and unstructured content ingested into Data 360. Harmonization normalizes and enriches content, resulting in a single harmonized schema suited for consistent rendering in the Content Viewer. Access the viewer through Data 360's Data Explorer or in Service Cloud's Enterprise Knowledge component.
products:
  - Data 360
release: "264"
---
# Content and Knowledge Harmonization

Use Harmonization to transform knowledge articles and unstructured content ingested into Data 360. Harmonization normalizes and enriches content, resulting in a single harmonized schema suited for consistent rendering in the Content Viewer. Access the viewer through Data 360's Data Explorer or in Service Cloud's Enterprise Knowledge component.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

The Harmonization dashboard contains a record of all harmonized content. From each record, you can view the harmonized content in the Content Viewer. Access the viewer in two ways:

- **From Data 360:** View harmonized files with the Content Viewer in [Data 360's Data Explorer tab](https://help.salesforce.com/s/articleView?id=data.c360_a_content_viewer_verify_content_rendering_in_data_explorer.htm&language=en_US&type=5).
- **From the Service Console:** View Salesforce Knowledge in the Enterprise Knowledge component in your Service Console. With consistent harmonized content, service reps see relevant and full documents and can explore more content without leaving the Service Console. See [Get Started with Enterprise Knowledge (Beta)](https://help.salesforce.com/s/articleView?id=service.knowledge_ek_about.htm&language=en_US&type=5)

## Billing Considerations

Data Harmonization and rendering can affect credit [consumption](https://help.salesforce.com/s/articleView?id=data.c360_a_unstructured_data_billing_considerations.htm&type=5&language=en_US) in these areas:

- Data Pipeline and Ingestion: Data 360 calculates usage based on the number of records processed during every ingestion. For incremental ingestion, Data 360 only processes new or updated files. For Content Viewer engagement telemetry, events count as another data stream and as processed rows.
- Data Harmonization and Processing: When you create or update a search index, Data 360 calculates usage based on the amount of data processed in megabytes.
- Data Queries: Every search action against the index triggers a data query and counts as consumption. Every question in an Agentforce conversation that triggers a search counts as a data query. Every request to render a page counts as consumption.
- Data Storage: These operations count toward storage:
    
    - File ingestion
    - Table creation, such as data lake object (DLO), data model object (DMO), harmonized DLO, harmonized DMO, and engagement telemetry DLO.
    - Chunk generation and index DMOs, which happens when you create a vector or hybrid index by using unstructured data.
    - The transcription DMO, if Data 360 processes audio and video files.
- LLM gateway calls for AI enrichment, based on the number of tokens in the request and the response. Salesforce counts these calls as standard Flex credits or standard Einstein requests. The requests occur when the harmonized DMO (HDMO) sends files to an LLM for AI enrichment, specifically for generating Q&A summaries and FAQs.

## Supported Connectors

You can enable the harmonization of content that is ingested into Data 360 through unstructured data connectors.

- Structured Data Connectors
    - [CRM](https://help.salesforce.com/s/articleView?id=data.c360_a_salesforce_crm_connector&language=en_US)
- Unstructured Data Connectors
    - [GitHub](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-github-unstructured-data-stream.html)
    - [GitHub](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-github-unstructured-data-stream.html)
    - [Google Drive](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-googledrive-udlo.html)
    - [Guru](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-a-guru-unstructured-data-stream.html)
    - [Microsoft SharePoint](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-microsoftsharepoint-udlo.html)
    - [Web Content (Crawler)](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-crawler-udlo.html)
    - [Web Content (Sitemap)](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-sitemap-udlo.html)
    - [YouTube](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-youtube-unstructured-data-stream.html)
    - [Zendesk](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-zendesk-udlo.html)
    - [Amazon S3](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-awss3-connector)
    - [Azure Blob Storage](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-azureblob-connector.html)

## Limitations and Considerations

See [Content Harmonization Known Limitations](https://help.salesforce.com/s/articleView?id=data.c360_a_content_harmonization_known_limitations.htm&release=264.0.0&type=5 "Certain functionalities aren't available for content harmonization. Keep these limitations in mind while harmonizing content and viewing it on the Content Viewer.")

## Get Started with Content and Knowledge Harmonization

To get started ask yourself: "What kind of content do I have?" If your content is in a Salesforce Org, follow the [Structured Data Workflow](https://help.salesforce.com/s/articleView?id=data.c360_a_configure_harmonization_for_structured_data.htm&release=264.0.0&type=5 "Use this workflow to configure harmonization for structured data such as Salesforce Knowledge."). If your content is in any of the sources listed in the unstructured connectors, follow the [Unstructured Data Workflow](https://help.salesforce.com/s/articleView?id=data.c360_a_unstructured_content_harmonization.htm&release=264.0.0&type=5 "Use this workflow to create an unstructured content harmonization configuration for Data 360 content. The content must be ingested with a supported connector.").

- **[Configure Harmonization for Structured Data](https://help.salesforce.com/s/articleView?id=data.c360_a_configure_harmonization_for_structured_data.htm&release=264.0.0&type=5)**  
    Use this workflow to configure harmonization for structured data such as Salesforce Knowledge.
- **[Configure Harmonization for Unstructured Content](https://help.salesforce.com/s/articleView?id=data.c360_a_unstructured_content_harmonization.htm&release=264.0.0&type=5)**  
    Use this workflow to create an unstructured content harmonization configuration for Data 360 content. The content must be ingested with a supported connector.
- **[Content Harmonization Known Limitations](https://help.salesforce.com/s/articleView?id=data.c360_a_content_harmonization_known_limitations.htm&release=264.0.0&type=5)**  
    Certain functionalities aren't available for content harmonization. Keep these limitations in mind while harmonizing content and viewing it on the Content Viewer.
- **[Content Harmonization Troubleshooting Guide](https://help.salesforce.com/s/articleView?id=data.c360_a_content_harmonization_troubleshooting_guide.htm&release=264.0.0&type=5)**  
    Tips for troubleshooting issues that can occur when you harmonize content in Data 360.

#### See Also

- [_Salesforce Help_: Content Harmonization Known Limitations](https://help.salesforce.com/s/articleView?id=data.content_harmonization_known_limitations.htm&language=en_US)
- [Configure Harmonization for Structured Data](https://help.salesforce.com/s/articleView?id=data.c360_a_configure_harmonization_for_structured_data.htm&release=264.0.0&type=5 "Use this workflow to configure harmonization for structured data such as Salesforce Knowledge.")
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f7a7105f6089b35a5e6c5f3d1dddab2557129097da538f3efe90e85b951dac77
title: Create a Confluence Unstructured Data Lake Object
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/confluence/c360-a-create-confluence-unstructured-udlo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-confluence-unstructured-udlo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 874de1cc12fb0f9f8693831e85a171fdb47787165214edd1616fb0867588d793
products:
  - Data 360
---
# Create a Confluence Unstructured Data Lake Object

Create an Unstructured Data Lake Object (UDLO) in Data 360 to ingest your organization's content from Confluence Cloud into Data 360.

The data stream ingests data from your selected Confluence space into a UDLO and maps it to an Unstructured Data Map Object (UDMO). Data 360 uses the UDMO to create a search index and uses it to ground AI-generated responses.

The connector ingests the following content types from Confluence:

- **Pages:** Confluence wiki pages with full body content
- **Blog Posts:** Blog entries published in the space
- **Comments:** Comments on pages and blog posts
- **Attachments:** Files attached to Confluence content

| User Permissions Needed       |                      |
| :---------------------------- | :------------------- |
| To connect unstructured data: | Data Cloud Architect |

Before you begin:

- Set up a [Confluence Unstructured Connection](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-confluence-unstructured-connection.html).
- Verify you have your Confluence Space ID.

1. From the **App Launcher**, select **Data Cloud**.
2. Click **Data Lake Objects** and then click **New**.
3. Select the **From External Files** tile, and click **Next**.
4. From the New Data Lake Object screen, select **Confluence Unstructured** and click **Next**.
5. From the **Select connection** dropdown list, choose an available connection. Data 360 auto-populates the source based on the connection that you select.
6. Enter the **Space ID** for the Confluence space you want to ingest. This is the Space ID you collected in Step 4 of [Prepare Your Confluence Unstructured Connection](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-prepare-confluence-unstructured-connection.html). For example, `ENG` or `MARKETING`.
7. Click **Next**.
8. Add an **Object Name** and an **Object API Name** for the UDLO. See [Data Lake Object Naming Standards](https://help.salesforce.com/s/articleView?id=data.c360_a_data_lake_object_naming.htm&type=5).
9. From the Data Space dropdown list, select a data space in which to create the new UDMO or a data space from which to select an existing UDMO.
10. Map the UDLO to a UDMO.
    - To create a new UDMO, click **New**.
    - To use an existing UDMO, click **Existing**, and select a UDMO from the list.
11. Optionally, leave the checkbox selected to create a search index configuration for the UDMO using system defaults that automatically selects text fields and a chunking strategy for each field. You can deselect the checkbox and create a search index configuration later if you choose not to do so now.
12. Select the checkbox to enable [Content Harmonization](https://help.salesforce.com/s/articleView?id=data.c360_a_harmonize_content_for_consistent_viewing.htm) for the UDLO. Leave it deselected to enable content harmonization later.

    **note:** If you enable content harmonization now, AI Enrichments (Summary and Q&A) are disabled by default. To enable AI Enrichments, create a [Harmonization Configuration](https://help.salesforce.com/s/articleView?id=data.c360_a_unstructured_content_harmonization.htm) **and** enable [Einstein](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm).

    **note:** When you enable content harmonization, you enable collection of [Content Viewer engagement data](https://help.salesforce.com/s/articleView?id=data.c360_a_content_viewer_user_engagement_insights.htm&type=5).

13. Click **Next**, or if you created a search index configuration, review the details.
14. Leave the remaining fields as-is to use the default settings, or rename and change the Search Configuration details and objects to make changes.
15. **Save** your work.

The connector begins to ingest your content. The ingestion process takes several minutes and the length of time depends on the size and number of Confluence content items you're ingesting. See the [Monitoring](https://help.salesforce.com/s/articleView?id=data.c360_a_monitor_the_status_of_unstructured_connectors_data_ingestion.htm&type=5) guide for checking the ingestion progress.

The connector supports incremental sync, which means subsequent ingestion runs only process content that has been created or modified since the last successful sync.

## See Also
- [*Salesforce Help*: Unstructured Data Workflow](https://help.salesforce.com/s/articleView?id=data.c360_a_unstructured_data_workflow.htm&type=5)
- [*Salesforce Help*: Use Data 360 Search for AI, Automation, and Analytics](https://help.salesforce.com/s/articleView?id=sf.c360_a_search_index_ground_ai.htm&type=5)
- [*Salesforce Help*: Create a Vector Search Index](https://help.salesforce.com/s/articleView?id=data.c360_a_search_index_create_vector_index_config.htm&type=5)
- [*Salesforce Help*: Create a Hybrid Search Index](https://help.salesforce.com/s/articleView?id=data.c360_a_hybridsearch_index_create.htm&type=5)
- [*Salesforce Help*: Using Retrieval Augmented Generation](https://help.salesforce.com/s/articleView?id=data.c360_a_rag_overview.htm&type=5)
- [Confluence Unstructured Connector Limitations and Troubleshooting](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-confluence-unstructured-connector-limitations.html)
- [Salesforce Help: Data Stream Settings and Refresh Modes](https://help.salesforce.com/s/articleView?id=data.c360_a_data_stream_edit_settings.htm&type=5)

---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7cafed6c00c563d3b2ea4ed9adb2ba7eff1dd6f357f3df88691c563af03c4c50
title: Create a Microsoft OneNote Unstructured Data Lake Object
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/microsoftonenote/c360-a-create-microsoftonenote-udlo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-microsoftonenote-udlo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 67ff5657996c72eb21207c0821a6bcc86b85f0258282e67cf07adf2c7e5578db
products:
  - Data 360
---
# Create a Microsoft OneNote Unstructured Data Lake Object

Create an Unstructured Data Lake Object (UDLO) in Data 360 to ingest your organization's content from Microsoft OneNote into Data 360.

The data stream ingests data from your selected repositories into a UDLO and maps it to an Unstructured Data Map Object (UDMO). Data 360 uses the UDMO to create a search index and uses it to ground AI-generated responses.

See [Unstructured Data File Formats and Connectors](https://help.salesforce.com/s/articleView?id=data.c360_a_unstructured_data_connect.htm&type=5) for a list of supported file formats.

| User Permissions Needed       |                      |
| :---------------------------- | :------------------- |
| To connect unstructured data: | Data Cloud Architect |

Before you begin:

- Set up a [Microsoft OneNote Unstructured Connection](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-microsoftonenote-connection.md).

1. From the **App Launcher**, select **Data Cloud**.
2. Click **Data Lake Objects** and then click **New**.
3. Select the **From External Files** tile, and click **Next**.
4. From the New Data Lake Object screen, select the **Microsoft OneNote Unstructured Data** tile and click **Next**.
5. From the **Select Connection** dropdown list, choose an available connection. Data 360 auto-populates the source based on the connection that you select.
6. Enter the **Site URL** of your OneNote workspace in the format `https://<tenant>.sharepoint.com/sites/<sitename>`. Copy the URL from the start up to the site name, omitting any specific page paths.
7. Select the checkbox for **Pages with Attachments** to ensure associated content is included.
8. Click **Next**.
9. Add an **Object Name** and an **Object API Name** for the UDLO. See [Data Lake Object Naming Standards](https://help.salesforce.com/s/articleView?id=data.c360_a_data_lake_object_naming.htm&type=5). The object API name must be unique, and the field autopopulates based on the object name.
10. From the **Data Space** dropdown list, select a data space in which to create the new Unstructured Data Map Object (UDMO) or a data space from which to select an existing UDMO.
11. Map the UDLO to a UDMO.
    - To create a new UDMO, click **New**.
    - To use an existing UDMO, click **Existing**, and select a UDMO from the list.
12. Add an **Object Name** and an **Object API Name** for the UDMO Mapping. See [Data Lake Object Naming Standards](https://help.salesforce.com/s/articleView?id=data.c360_a_data_lake_object_naming.htm&type=5). The object API name must be unique, and the field autopopulates based on the object name.
13. Click **Next**.
14. In the Search Index Configuration section, leave the checkbox selected to **Enable Semantic Search with System Defaults**. The system default settings automatically select text fields and apply a chunking strategy for each field. Deselect the checkbox to create a search index configuration later.
15. Select the checkbox to enable [Content Harmonization](https://help.salesforce.com/s/articleView?id=data.c360_a_harmonize_content_for_consistent_viewing.htm&type=5) for the UDLO. Leave it deselected to enable content harmonization later.

**note:** If you enable content harmonization now, AI Enrichments (Summary and Q&A) are disabled by default. To enable AI Enrichments, create a [Harmonization Configuration](https://help.salesforce.com/s/articleView?id=data.c360_a_unstructured_content_harmonization.htm&type=5) **and** enable [Einstein](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&type=5).

**note:** When you enable content harmonization, you enable collection of [Content Viewer engagement data](https://help.salesforce.com/s/articleView?id=data.c360_a_content_viewer_user_engagement_insights.htm&type=5).

16. Click **Next**, or if you created a search index configuration, review the details.
17. Leave the remaining fields as-is to use the default settings, or rename and change the Search Configuration details and objects to make changes.
18. **Save** your work.

The connector begins to ingest your content. The ingestion process takes several minutes and the length of time depends on the size and number of the Microsoft OneNote assets you're ingesting. See the [Monitoring](https://help.salesforce.com/s/articleView?id=data.c360_a_monitor_the_status_of_unstructured_connectors_data_ingestion.htm&type=5) guide for checking the ingestion progress.

## See Also

- [_Salesforce Help_: Unstructured Data Workflow](https://help.salesforce.com/s/articleView?id=data.c360_a_unstructured_data_workflow.htm&type=5)
- [_Salesforce Help_: Use Data 360 Search for AI, Automation, and Analytics](https://help.salesforce.com/s/articleView?id=data.c360_a_search_index_ground_ai.htm&type=5)
- [_Salesforce Help_: Create a Vector Search Index](https://help.salesforce.com/s/articleView?id=data.c360_a_search_index_create_vector_index_config.htm&type=5)
- [_Salesforce Help_: Create a Hybrid Search Index](https://help.salesforce.com/s/articleView?id=data.c360_a_hybridsearch_index_create.htm&type=5)
- [_Salesforce Help_: Using Retrieval Augmented Generation](https://help.salesforce.com/s/articleView?id=data.c360_a_rag_overview.htm&type=5)
- [_Salesforce Help_: Data Stream Settings and Refresh Modes](https://help.salesforce.com/s/articleView?id=data.c360_a_data_stream_edit_settings.htm&type=5)
- [_Salesforce Help_: Data 360 Limits and Guidelines](https://help.salesforce.com/s/articleView?id=data.c360_a_limits_and_guidelines.htm&type=5)

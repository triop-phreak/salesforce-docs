---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8675e876d6329841387f2cd5d2a66110eb933bd96972b4fec007ceda2c0ce8b9
title: Create a Zendesk Unstructured Data Lake Object (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/zendesk/c360-a-create-zendesk-udlo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-zendesk-udlo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fbde899275a0553362de0ea27c5cdc4417eb1cf0bccc9c89319f03a856a986d1
products:
  - Data 360
---
# Create a Zendesk Unstructured Data Lake Object (Beta)

Create an unstructured data lake object (UDLO) in Data 360 to ingest your Zendesk Knowledge articles into Data 360.

See the [Unstructured Data File Formats and Connectors](https://help.salesforce.com/s/articleView?id=data.c360_a_unstructured_data_connect.htm&type=5) for a list of supported file formats.

**note:** This feature is a Beta Service. A customer may opt to try a Beta Service in its sole discretion. Any use of the Beta Service is subject to the applicable Beta Services Terms provided at [Agreements and Terms.](https://www.salesforce.com/company/legal/agreements/) If you have questions or feedback about this Beta Service, contact the Data 360 Connector team at [datacloud-connectors-beta@salesforce.com.](mailto:datacloud-connectors-beta@salesforce.com)

| User Permissions Needed       |                      |
| ----------------------------- | -------------------- |
| To connect unstructured data: | Data Cloud Architect |

Before you begin:

- Make sure you've set up a Zendesk connection.

1.  From App Launcher, select **Data Cloud**.

2.  Click **Data Lake Objects** and then click **New**.

3.  To choose a method for creating your data lake object, select **From External Files**, and click **Next**.

4.  Choose the Zendesk connector, and click **Next**.

5.  To specify what content is ingested into Data Cloud, from the **Select Connection** dropdown list, select the Zendesk connection you previously created. Data Cloud auto-populates the source based on the connection that you select.

6.  Configure what Zendesk Knowledge articles you want to ingest.

- **Included Categories**, Enter the category numbers for the Zendesk Knowledge articles you want to ingest. Separate multiple categories with a comma, for example: `33947411893029, 45247421893041`.
- **Included Sections**, Enter the category section numbers for the Zendesk Knowledge articles you want to ingest. Separate multiple sections with a comma, for example: `36947911883069, 75957411893379`. Each section you enter must have a parent category under “Included Categories”, otherwise the section is ignored. Leave this field blank to include all the sections in your specified categories.

7.  Set the filters you prepared to refine which Zendesk Knowledge articles to ingest. Each filter you set narrows the filtering criteria. For example, if you include a label and filter by creation date, then only articles from your specified category that have this label and that were created on or after the date you specify, are included in the ingestion.

- **Included Tags**, Enter the Zendesk Knowledge tags for articles you want to ingest. Separate multiple tags with a comma, for example: `Tag1, Tag2`.
- **Excluded Tags**, Enter the Zendesk Knowledge tags for articles you don’t want to ingest. Separate multiple tags with a comma, for example: `Tag1, Tag2`.
- **Included Labels**, Enter the Zendesk Knowledge labels for articles you want to ingest. Separate multiple tags with a comma, for example: `Label1,Label2`.
- **Excluded Labels**, Enter the Zendesk Knowledge labels for articles you don’t want to ingest. Separate multiple tags with a comma, for example: `Label1, Label2`.

**note:** If an article has both an excluded and an included tag or label, it’s not ingested.

- **Created On or After Date**, Select a creation date on or after which Zendesk articles are ingested.
- **Last Updated On or After**, Select a “Last Update” date on or after which Zendesk articles are ingested.

8.  Click **Next**.
    The connector refreshes the ingestion every hour. To view sync status, go to your Data Stream status.

9.  To set up your unstructured lake object and its associated data model object, add an Object Name and an Object API Name for the UDLO. See [Data Lake Object Naming Standards](https://help.salesforce.com/s/articleView?language=en_US&id=data.c360_a_data_lake_object_naming.htm&type=5).

10. Map the UDLO to a UDMO.

- To create a new UDMO, click **New**. Then select from the Data Space dropdown list a data space in which to create it. Add an Object Name and an Object API Name for the UDLO. See [Data Lake Object Naming Standards](https://help.salesforce.com/s/articleView?language=en_US&id=data.c360_a_data_lake_object_naming.htm&type=5).
- To use an existing UDMO, click **Existing**, and select a data space and a UDMO from the list from which to select the existing UDMO.

11. Optionally, leave the checkbox selected to create a search index configuration for the UDMO using system defaults that automatically selects text fields and a chunking strategy for each field. You can deselect the checkbox and create a search index configuration later if you choose not to do so now.
12. Select the checkbox to enable [Content Harmonization](https://help.salesforce.com/s/articleView?id=data.c360_a_harmonize_content_for_consistent_viewing.htm) for the UDLO. Leave it deselected to enable content harmonization later.

    **note:** If you enable content harmonization now, AI Enrichments (Summary and Q&A) are disabled by default. To enable AI Enrichments, create a [Harmonization Configuration](https://help.salesforce.com/s/articleView?id=data.c360_a_unstructured_content_harmonization.htm) **and** enable [Einstein](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm).

    **note:** When you enable content harmonization, you enable collection of [Content Viewer engagement data](https://help.salesforce.com/s/articleView?id=data.c360_a_content_viewer_user_engagement_insights.htm&type=5).

13. Click **Next**, or if you created a search index configuration, review the details, and save your work.

The data stream now ingests your Zendesk Knowledge data into an unstructured data lake object, and maps it to an unstructured data model object (UDMO). From this UDMO, a search index is created which can now be used to ground AI-generated responses. [Monitor the status of unstructured connectors data ingestion](https://help.salesforce.com/s/articleView?language=en_US&id=data.c360_a_data_lake_object_naming.htm&type=5).

## See Also

- [Salesforce Help: Data Stream Settings and Refresh Modes](https://help.salesforce.com/s/articleView?id=data.c360_a_data_stream_edit_settings.htm&type=5)
- [Zendesk Troubleshooting Guide](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-zendesk-troubleshooting-guide.md)
- [Common Zendesk Errors and Solutions](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-common-zendesk-errors-and-solutions.md)

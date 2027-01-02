---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 05396115be16fddc354cd3b55dd751bb100400b578421b82cc8d349a444a1971
title: Create an Unstructured Data Connection from the Web Content Crawler
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/webcontentcrawler/c360-a-create-crawler-udlo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-crawler-udlo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a981899e9d32b9ae56750fa97e503dd9435059d7aead08ca9bc31ccb4f6282eb
products:
  - Data 360
---
# Create an Unstructured Data Connection from the Web Content Crawler

Create an unstructured data lake object in Data 360 to ingest your organization’s marketing, ecommerce, documentation, or other website content into Data 360.

See the [Unstructured Data File Formats and Connectors](https://help.salesforce.com/s/articleView?id=data.c360_a_unstructured_data_connect.htm&type=5) for a list of supported file formats.

| User Permissions Needed       |                      |
| ----------------------------- | -------------------- |
| To connect unstructured data: | Data Cloud Architect |

Before you begin:

- Make sure you've set up a Web Content (Crawler) connection.

## Step 1: Configure the Connector Details

1. From App Launcher, select **Data Cloud**.
2. Click **Data Lake Objects** and then click **New**.
3. To choose a method for creating your data lake object, select **From External Files**, and click **Next**.
4. Choose the **Web Content (Crawler)** connector, and click **Next**.
5. To specify what content is ingested into Data 360, from the **Select Connection** dropdown list, select the Web Content (Crawler) connection you previously created. Data 360 populates the source based on the connection that you select.
6. Configure what content is ingested from the website you connect to Data 360.

   **note:** This connector supports HTML, PDF, and image formats: .jpg, .jpeg, .png. Data 360 skips other file types and doesn't ingest them.

   - **Crawl Depth**: Enter the number of levels (1–8) you want to include in the ingestion, from the starting URL you provided when you set up the connection. For example, if you enter your website’s home page URL and set the crawl depth as 1, the home page and its immediate links are ingested. If the crawl depth is 2, then the home page, the pages it links to, and the pages those pages link to are ingested. Links outside of the website’s domain are not ingested.
   - **Included Page Element**: Enter the CSS selector you prepared to specify which HTML element to include. Add the element without any surrounding parentheses or single quotes. The first matching HTML element and its child elements are included. You can only enter one CSS selector. By default, the body page element, representing the content of the HTML page, is included.

     **tip:** To extract a CSS selector, use your browser’s dev tools to inspect a page, find the HTML element you want to ingest, right-click it, and then from the menu, click **Copy** > **Copy selector**.

   - Select **Remove URL Parameters** to remove the query parameter when performing a "clean link" (cleans the URL after "?").
   - **Included Web Pages**: Enter the regular expression you prepared to match the pages you want to ingest. For example, if you enter `.*/content/.*`, all pages under the starting URL that include `/content/` in their URL path are included. Leave this field empty to include all pages under the starting URL. For additional examples of Regular Expressions, see [Regular Expression Examples](#regular-expression-examples).

7. In the **Page Elements** section, select the HTML elements to include in the ingestion, in addition to the `<body>` element.
   You can select none, one, or multiple elements. When the connector runs, it ingests the content located
   inside the selected HTML elements. If you don't select any elements the `<body>` element is ingested by default.
8. In the **Custom Metadata Extraction** section, define one or more metadata fields to extract from each crawled page. 
   * In the **Name** field, provide a name.
   * In the **Selector** field, provide one or more CSS selectors. Separate selectors with a comma.
   * In the **Type** field, select an extraction type. Choose **Text content** to extract text inside the HTML elements, or **Attribute** to extract the attributes to the HTML elements. If you select **Attribute**, add an attribute to the **Attribute** field. For example, `href`.
   To add additional metadata extraction fields, click **Add metadata field**.
9. Click **Next**.
   The connector ingests the data every 24 hours. To view the ingestion status, go to your Data Stream status.

## Step 2: Map the Unstructured Data Lake Object to an Unstructured Data Model Object

1. To set up your unstructured lake object and its associated data model object, add an **Object Name** and an **Object API Name** for the UDLO. See [Data Lake Object Naming Standards](https://help.salesforce.com/s/articleView?language=en_US&id=data.c360_a_data_lake_object_naming.htm&type=5).
2. Map the UDLO to a UDMO.

    - To create a new UDMO, click **New**. Then select from the Data Space dropdown list a data space in which to create it. Add an Object Name and an Object API Name for the UDMO. See [Data Lake Object Naming Standards](https://help.salesforce.com/s/articleView?language=en_US&id=data.c360_a_data_lake_object_naming.htm&type=5).
    - To use an existing UDMO, click **Existing**, and select a data space and a UDMO from the list from which to select the existing UDMO.

3. Optionally, leave the checkbox selected to create a search index configuration for the UDMO using system defaults that automatically selects text fields and a chunking strategy for each field. You can deselect the checkbox and create a search index configuration later if you choose not to do so now.
4. Select the checkbox to enable [Content Harmonization](https://help.salesforce.com/s/articleView?id=data.c360_a_harmonize_content_for_consistent_viewing.htm) for the UDLO. Leave it deselected to enable content harmonization later.

    **note:** If you enable content harmonization now, AI Enrichments (Summary and Q&A) are disabled by default. To enable AI Enrichments, create a [Harmonization Configuration](https://help.salesforce.com/s/articleView?id=data.c360_a_unstructured_content_harmonization.htm) **and** enable [Einstein](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm).

    **note:** When you enable content harmonization, you enable collection of [Content Viewer engagement data](https://help.salesforce.com/s/articleView?id=data.c360_a_content_viewer_user_engagement_insights.htm&type=5).

5. Click **Next**, or if you created a search index configuration, review the details, and save your changes.

The data stream now ingests your website data into an unstructured data lake object, and maps it to an unstructured data model object (UDMO). From this UDMO, a search index is created which can now be used to ground AI-generated responses.
Use the [Monitoring Guidelines](https://help.salesforce.com/s/articleView?id=data.c360_a_monitor_the_status_of_unstructured_connectors_data_ingestion.htm&type=5) for tips on how to track your connector's ingestion progress.

### Regular Expression Examples

Instead of manually listing every URL you want to include in the ingestion, use a regular expression (regex) that includes URLs with specific text or structure patterns.

- For URLs containing the text “support-content”, use the regular expression `.*support-content.*`. This includes any URLs containing the specified text, regardless of what comes before or after it.
- For URLs containing the path “/support/content/”, use the regular expression `.*\/support\/content\/.*`. This includes any URLs containing the specified path, regardless of what comes before or after it.

## Change Detection in Upsert Mode

This connector supports only Upsert mode. On a scheduled refresh, Data 360 checks each page to decide whether to skip it or ingest it, using this fallback order:

1. The HTTP `Last-Modified` header, if the page provides one.
2. The page’s `ETag`, if HTTP `Last-Modified` header is not available.
3. If neither is available, it compares the current page’s HTML content hash to the previous content hash. If there is a difference, the page is ingested.

Data 360 ingests only the pages that are flagged as changed.

## Edit the Data Stream

After you create the UDLO, you have the option to edit the settings. Each connector has different settings available.

1. From App Launcher, select **Data Cloud**.
2. Select the **Data Stream** tab.
3. Find the row for the Web Content (Crawler) connection data stream.
4. At the end of the row, expand the menu and click **Edit**.
5. Change any of the available settings. See the list below.
6. **Save** your changes.

For this connector, you can edit the following settings.

- **Data Stream Name**: Choose a different name (see step 10 above).
- **Refresh Mode**: This connector only uses Upsert. There is no need to change it.
- **Crawl Depth**: Choose a different crawl depth (see step 6 above).
- **Included Page Element**: Enter a different CSS Selector (see step 6 above).
- **Included Web Pages**: Enter a different regular expression (see step 6 above).
- **Remove URL Parameters**: Select to remove the query parameter when performing a clean link (see step 6 above).
- **Included Page Elements**: Select different HTML elements to include (see step 7 above).
- **Schedule**: Set the time interval for refresh.
- **Refresh Immediately**: Start refresh now.

## See Also

- [Salesforce Help: Data Stream Settings and Refresh Modes](https://help.salesforce.com/s/articleView?id=data.c360_a_data_stream_edit_settings.htm&type=5)
- [Web Content (Crawler) Connector Limitations](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-web-content-crawler-connector-limitations.md)
- [Web Content (Crawler) Connector Troubleshooting Guide](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-crawler-troubleshooting-guide.md)
- [Common Web Content (Crawler) Connector Errors and Solutions](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-common-web-content-crawler-errors-and-solutions.md)

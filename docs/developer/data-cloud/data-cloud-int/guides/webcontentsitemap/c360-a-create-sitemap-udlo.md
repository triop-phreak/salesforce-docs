---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 77c77788e79efbb2405e8b27b174a6f435cbf15811fb5a4975953da94535c728
title: Create an Unstructured Data Connection from the Web Content Sitemap
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/webcontentsitemap/c360-a-create-sitemap-udlo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-sitemap-udlo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5710d5e0fbf62268c11efa91138f5d94a64ac07611c6bf2181dc21c92a068386
products:
  - Data 360
---
# Create an Unstructured Data Connection from the Web Content Sitemap

Create an unstructured data lake object in Data 360 to ingest your organization’s marketing, ecommerce, documentation, or other website content into Data 360.

See the [Unstructured Data File Formats and Connectors](https://help.salesforce.com/s/articleView?id=data.c360_a_unstructured_data_connect.htm&type=5) for a list of supported file formats.

| User Permissions Needed       |                      |
| ----------------------------- | -------------------- |
| To connect unstructured data: | Data Cloud Architect |

Before you begin:

- Make sure you've set up a Web Content (Sitemap) connection.

## Step 1: Configure the Connector Details 

1. From App Launcher, select **Data Cloud**.
2. Click **Data Lake Objects** and then click **New**.
3. To choose a method for creating your data lake object, select **From External Files**, and click **Next**.
4. Choose the **Web Content (Sitemap)** connector, and click **Next**.
5. To specify what content Data 360 ingests, from the **Select Connection** dropdown list, select the Web Content (Sitemap) connection you previously created. Data 360 populates the source based on the connection that you select.
6. Configure what content Data 360 ingests from the website you connect.

   **note:** This connector currently supports only HTML and PDF formats and also supports image formats: .jpg, .jpeg, .png. Data 360 skips other file types and doesn't ingest them.

   - **Included Web Pages**: Enter the regular expression you prepared to match the pages you want to ingest. For example, if you enter `.*/content/.*`, all pages under the starting URL that include `/content/` in their URL path are included. Leave this field empty to include all pages under the starting URL. For additional examples, see [Regular Expression Examples](#regular-expression-examples).

   - **Included Page Element**: Enter the CSS selector you prepared to specify which HTML element to include. Add the element without any surrounding parentheses or single quotes. The first matching HTML element and its child elements are included. You can only enter one CSS selector. By default, the body page element, representing the content of the HTML page, is included.

     **tip:** To extract a CSS selector, use your browser’s dev tools to inspect a page, find the HTML element you want to ingest, right-click it, and then from the menu, click **Copy** > **Copy selector**.

   - Select **Ingest data from external domains** if you want to include content that is linked from the site you are crawling. This can be useful if your documentation site has a link to your corporate website. In this case, your corporate content would be ingested as well.

     **note:** It is your obligation to ensure that you have the rights to the data collected using this feature. Salesforce disclaims all liability with respect to such data collected.

   - **Included Website URL Paths**: When the connector runs, the ingestion process confirms that the links in the
     sitemap match the sitemap domain.
     There may be cases where your domain has differences you want to preserve.  
     For example, you may have URLs in your sitemap that have related sub-URLs
     (such as language versions, pagination, or filtered pages).
     To allow for these differences, select **Primary and sub-paths** to include all associated sub-URLs.
     If you want to not include the additional URLs, select **Primary path only** to ingest only the main URL.

   - Select **Remove URL Parameters** to remove the query parameter when performing a clean link.
     This action removes the URL text that follows the `?`.

7. If you want to use only files that were added or changed from a specific date:
   - In the **Content Filtering Details** section, use the calendar picker to select a date. You can't select a range, only a start date. Data 360 ingests all files added or changed from this date forward.
8. In the **Page Elements** section, select the HTML elements to include in the ingestion, in addition to the `<body>` element.
   You can select none, one, or multiple elements. When the connector runs, it ingests the content located
   inside the selected HTML elements. If you don't select any elements the `<body>` element is ingested by default.
9. In the **Custom Metadata Extraction** section, define one or more metadata fields to extract from each crawled page. 
   * In the **Name** field, provide a name.
   * In the **Selector** field, provide one or more CSS selectors. Separate selectors with a comma.
   * In the **Type** field, select an extraction type. Choose either **Text content** to extract text inside the HTML elements, or **Attribute** to extract the attributes to the HTML elements. If you select **Attribute**, add an attribute to the **Attribute** field. For example, `href`.
   To add additional metadata extraction fields, click **Add metadata field**.
10. Click **Next**.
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

5. Click **Next**, or if you created a search index configuration, review the details, and **Save** your work.

The data stream now ingests your website data into an unstructured data lake object, and maps it to an unstructured data model object (UDMO). From this UDMO, a search index is created which can now be used to ground AI-generated responses.
Use the [Monitoring Guidelines](https://help.salesforce.com/s/articleView?id=data.c360_a_monitor_the_status_of_unstructured_connectors_data_ingestion.htm&type=5) for tips on how to track your connector's ingestion progress.

### Regular Expression Examples

Instead of manually listing every URL you want to include in the ingestion, use a regular expression (regex) that includes URLs with specific text or structure patterns.

- For URLs containing the text "support-content", use the regular expression `.*support-content.*`. This includes any URLs containing the specified text, regardless of what comes before or after it.
- For URLs containing the path "/support/content/", use the regular expression `.*\/support\/content\/.*`. This includes any URLs containing the specified path, regardless of what comes before or after it.

## Change Detection in Upsert Mode

This connector supports only Upsert mode. On a scheduled refresh, Data 360 checks each page to decide whether to skip it or ingest it, using this fallback order:

1. The HTTP `Last-Modified` header, if the page provides one.
2. The page’s `ETag`, if HTTP `Last-Modified` header is not available.
3. If neither is available, it compares the current page’s HTML content hash to the previous content hash. If there is a difference, the page is ingested.

Data 360 ingests and indexes only the pages flagged as changed. It skips unchanged pages, which reduces Flex Credit consumption.

**note:** The `lastmod` value in your sitemap.xml file isn't part of this change-detection logic. Data 360 doesn't use `lastmod` to decide whether to skip or ingest a page.

## Edit the Data Stream

After you create the UDLO, you have the option to edit the settings. Each connector has different settings available.

1. From the Data Cloud App in the App Launcher, click **Data Stream**.
2. Find the row which has the Web Content Sitemap data stream.
3. At the end of the row, expand the menu and click **Edit**.
4. Change any of the available settings. See the list below.
5. **Save** your changes.

For this connector, you can edit the following settings.

- **Data Stream Name**: Choose a different name (see step 10 above).
- **Refresh Mode**: This connector only uses Upsert. There is no need to change it.
- **Included Web Pages**: Enter a different regular expression (see step 6 above).
- **Included Page Element**: Enter a different CSS Selector (see step 6 above).
- **Ingest Data from External Domains**: Select to include content that is linked from the site you are crawling or remove to not include this content (see step 6 above).
- **Included Website URL Paths**: Choose a different option (see step 6 above).
- **Remove URL Parameters**: Select to remove the query parameter when performing a clean link (see step 6 above).
- **Page Elements**: Select different HTML elements (see step 8 above).
- **Schedule**: Set the time interval for refresh.
- **Refresh Immediately**: Start refresh now.

## See Also

- [Salesforce Help: Data Stream Settings and Refresh Modes](https://help.salesforce.com/s/articleView?id=data.c360_a_data_stream_edit_settings.htm&type=5)
- [Web Content (Sitemap) Connector Limitations](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-web-content-sitemap-connector-limitations.md)
- [Web Content (Sitemap) Troubleshooting Guide](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-sitemap-troubleshooting-guide.md)
- [Web Content (Sitemap) Connector Errors and Solutions](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-common-web-content-sitemap-errors-and-solitions.md)

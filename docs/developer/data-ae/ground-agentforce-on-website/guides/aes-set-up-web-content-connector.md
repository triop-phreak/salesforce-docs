---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9dec38d8c19affdf85259b3d46071292407edb133c832c1feb83f6b978235052
title: "Step 2: Set Up a Web Content Connector and Verify Content Ingestion"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-ae/ground-agentforce-on-website/guides/aes-set-up-web-content-connector.md
canonical_url: https://developer.salesforce.com/docs/ai/ground-agentforce-on-website/guide/aes-set-up-web-content-connector.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b1693e73d6d04eaa9733fb4a3706e50e0fbe3528ec3af8d3563d61ff20cd7ba3
products:
  - Agentforce
---
# Step 2: Set Up a Web Content Connector and Verify Content Ingestion

## 1. Set Up a Web Content Connector

Now that you've strategized your site ingestion and selected a web content connector, set it up. Follow the specific instructions in the connector documentation, noting that additional settings are available to further refine your content ingestion.

After you set up your connector, confirm that the expected content is in Data 360.

**important:** Follow the set-up instructions in your selected connector documentation. As you set up the connector, don't enable the default search index. Instead, this guide provides instructions for a customized search index in [Create Search Index and Retriever](https://developer.salesforce.com/docs/ai/ground-agentforce-on-website/guide/aes-create-search-index-and-retriever.md).

- Set up the [Web Content (Sitemap) connector](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-web-content-sitemap-connector.html).

  **OR**

- Set up the [Web Content (Crawler) connector](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-web-content-crawler-connector.html).

## 2. Verify Content Ingestion

After you set up your connector and Data 360 starts the ingestion process, check the syncing status on the Data Streams tab (see [Monitor the Status of Unstructured Connectors Data Ingestion](https://help.salesforce.com/s/articleView?id=data.c360_a_monitor_the_status_of_unstructured_connectors_data_ingestion.htm&type=5)). Then continue with the relevant validations for the sitemap or crawler connector.

### Confirm Ingestion of Expected Number of Pages (Sitemap)

Verify that Data 360 ingested the number of pages you expected based on your sitemap and filters.

#### Estimate Number of Pages for Ingestion

Based on your sitemap and filtering strategy, estimate the number of pages you expect Data 360 to ingest by reviewing your sitemap and counting the entries matching your filters. You can compare this number against Data 360.

#### Compare Page Count in Data 360

On the Data Streams tab, make sure your data stream’s Last Run Status is Success and query the Data Lake Object (DLO) to confirm the number of ingested HTML pages.

1. On Data Cloud app, go to the **Query Editor** tab.
2. To create a new workspace, give it a name and save your changes.
3. On the left, select **Data Lake Objects** and select your Data Lake Object (DLO).
4. Click **Create Query** on the right.
5. Paste the following query example, replacing `DLO API Name` with your Data Lake Object API name. To find your Data Lake Object (DLO) API name, look for it in double quotes in the Query Editor or on your DLO tab.

```sql
SELECT COUNT(*)
FROM "DLO API Name"
WHERE "ContentType__c" = 'text/html'
```

#### Example

Cirrus has filtered its ingestion to product-related content (`.*/products/.*`). The team reviews the sitemap and counts the entries matching this pattern. They find 20 URLs on the sitemap that contain this expression, which gives them a concrete number to compare against Data 360. After they run the query, the result is 20, which matches the number of product pages found on the sitemap.

**note:** The exact count may vary over time as the source site changes, but the process stays the same: define the expected scope first, then compare it to what was actually ingested.

#### Troubleshooting Mismatch Errors

The result of the query should be reasonably close to the expected number of pages you identified. If there's a meaningful gap, investigate before you continue. Possible reasons for a mismatch include:

- The regular expression filtered out more than you intended.
- Some URLs in the sitemap point to non-HTML assets.
- The source content changed between your review and the sync.
- Some pages were skipped or failed during ingestion.

### Validate Sample Pages (Crawler)

To validate a crawler-based ingestion, use the sample pages you identified earlier.

1. On the Data Cloud app, go to the **Query Editor** tab.
2. To create a new workspace, give it a name and save your changes.
3. On the left, select **Data Lake Objects** and select your Data Lake Object (DLO).
4. Click **Create Query** on the right.
5. Paste the following query example, replacing `DLO API Name` with your Data Lake Object API name. To find your Data Lake Object (DLO) API name, look for it in double quotes in the Query Editor or on your DLO tab.

```sql
SELECT URL__c, Title__c, FilePath__c, ContentType__c
FROM "DLO API Name"
WHERE URL__c LIKE '%URL YOU WANT TO TEST%'
```

This query helps confirm that Data 360 ingests the relevant content.

- The expected page exists.
- The stored URL is correct.
- The content type is correct.
- The connector ingested the kind of content that you intended for agent grounding.

If the content validation is unsuccessful, fix the ingestion setup before continuing. It's easier to correct filtering or connector configuration now than after you build the search index and connect it to an agent.

## Before You Continue

Before moving on to create a search index, make sure that the answer to these questions is **yes**.

- Did the sync complete successfully?
- Are your sample pages ingested?
- Does the content in Data 360 match the intended scope?

If the answer to any of these questions is no, fix the ingestion setup before continuing. It's easier to correct filtering or connector configuration now than after you build the search index and connect it to an agent.

## Next Step

- [Step 3: Create Search Index and Retriever](https://developer.salesforce.com/docs/ai/ground-agentforce-on-website/guide/aes-create-search-index-and-retriever.md): Create the search index and retriever that your agent will use over the ingested website content.

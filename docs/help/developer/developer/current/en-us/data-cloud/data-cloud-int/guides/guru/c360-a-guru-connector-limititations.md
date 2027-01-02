---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3859e22ef91f005287e50bf16be021fb626b27afad7a14a41392cc9ad62cb392
title: Guru Limitations
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/guru/c360-a-guru-connector-limititations.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-guru-connector-limititations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 59a71ed16c4fa35fea8c3f286b81e52a4115f2f1d4f84efecdcfe43b0c143723
products:
  - Data 360
---
# Guru Limitations

Learn about the functional limitations of the connector designed for Guru that affect certain behaviors and outcomes.
The solutions listed below are unique to the Guru connector.
If your issue applies to other connectors, check [this guide](https://help.salesforce.com/s/articleView?language=en_US&id=data.c360_a_limits_and_guidelines.htm&type=5) for instructions.

The following are limitations or troubleshooting information:

- [General Data 360 Limitations](#general-data-360-limitations)
- [New Data Fails to Ingest](#new-data-fails-to-ingest)
- [A Data Lake Object and a Data Model Object Were Created, But the Search Index and Chunking Failed](#a-data-lake-object-and-a-data-model-object-were-created-but-the-search-index-and-chunking-failed)

## General Data 360 Limitations

Learn about [Data 360's general limitations](https://help.salesforce.com/s/articleView?language=en_US&id=data.c360_a_limits_and_guidelines.htm&type=5) which may create issues for this specific connector.

## New Data Fails to Ingest

When you ingest cards using the Guru connector, Data 360 syncs it.

### Issue

The sync fails.

### Solution

Review the [troubleshooting guide](https://help.salesforce.com/s/articleView?language=en_US&id=data.c360_a_limits_and_guidelines.htm&type=5) for common errors and solutions.

## A Data Lake Object and a Data Model Object Were Created, But the Search Index and Chunking Failed

When you create a new Guru connector, you can enable search indexing.

### Issue

Search Index or chunks weren't created.

### Solution

Create or rebuild the search index:

1. From App Launcher, select **Data Cloud**.
2. Do **one** of the following:
3. If you already have a Search index, open the **Search Index** tab, select the Search Index you created, and click **Rebuild** from the dropdown menu on the right.
4. If you need to create a Search index, from the Search Index tab: Click **New > Easy Setup**, and select the corresponding Data Model Object.

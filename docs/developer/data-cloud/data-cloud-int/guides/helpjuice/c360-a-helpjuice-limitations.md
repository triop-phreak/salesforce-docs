---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 999a07a93e0f5d967fc7a717083bcf547b1d4ebf3bb8a7a9cf5a3c25c8bdc476
title: Helpjuice Connector Limitations and Troubleshooting
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/helpjuice/c360-a-helpjuice-limitations.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-helpjuice-limitations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e4350356dfe954b60318ba2c44abe410a44076490178b317e878f25e012320fa
products:
  - Data 360
---
# Helpjuice Connector Limitations and Troubleshooting

Here are some tips for troubleshooting issues that occur when you ingest Helpjuice knowledge base articles into Data 360 with the Helpjuice connector.
These solutions are unique to the Helpjuice connector.

If your issue applies to other connectors, check [this guide](https://help.salesforce.com/s/articleView?language=en_US&id=data.c360_a_limits_and_guidelines.htm&type=5) for instructions.

- [General Data 360 Limitations](#general-data-360-limitations)
- [Clicking Test Connection in the Connection Setup Fails](#clicking-test-connection-in-the-connection-setup-fails)
- [New Data Fails to Ingest](#new-data-fails-to-ingest)
- [Search Index and Chunking Failed](#search-index-and-chunking-failed)

## General Data 360 Limitations

Learn about Data 360's General Limitations, which create issues for this specific connector.

## Clicking Test Connection in the Connection Setup Fails

When you create a connection, Data 360 performs a validation test.

### Issue

The test connection fails.

### Solution

If you use password authentication and the user of this password has two-factor authentication, the connection fails.
To authenticate in such a case, select the token authentication option.

## New Data Fails to Ingest

When you ingest data with the Box connector, Data 360 syncs it.

### Issue

The sync fails.

### Solution

Review the [Troubleshooting guide](https://help.salesforce.com/s/articleView?language=en_US&id=data.c360_a_limits_and_guidelines.htm&type=5) for common errors and solutions.

## Search Index and Chunking Failed

When you create a Box connector, turn on search indexing.

### Issue

Data 360 didn't create a search index or chunks.

### Solution

The solution is to create or rebuild the search index.

1. From App Launcher, select **Data Cloud**.
2. Do one of these steps:
   a. If you have a search index:
   1. Open the **Search Index** tab.
   2. Select the search index that you created.
   3. Click **Rebuild** from the dropdown menu on the right.
      b. If you don’t have a search index, create one:
   4. From the search index tab, click **New > Easy Setup**.
   5. Select the corresponding Data Model Object.

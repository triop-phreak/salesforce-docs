---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 93e0db4bfcf8b15b9771249048e10ac51278678295705fb56d05d7a3df7189da
title: Adobe Experience Manager (AEM) Connector Limitations and Troubleshooting
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/aem/c360-a-aem-connector-limitations.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-aem-connector-limitations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 82a4fccff66e4373d52a3f317c877347e6a5ab2063257b0a5390556ce99b4c41
products:
  - Data 360
---
# Adobe Experience Manager (AEM) Connector Limitations and Troubleshooting

Here are some tips for troubleshooting issues that occur when you ingest AEM assets and pages into Data 360 with the AEM connector.
These solutions are unique to the AEM connector.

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

When you ingest data with the AEM connector, Data 360 syncs it.

### Issue

The sync fails.

### Solution

Review the [Troubleshooting guide](https://help.salesforce.com/s/articleView?language=en_US&id=data.c360_a_limits_and_guidelines.htm&type=5) for common errors and solutions.

## Search Index and Chunking Failed

When you create an AEM connector, turn on search indexing.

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

---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6b1759df275b05fe41021d5348ea6431a0727677a384c127f85e7574918a457f
title: IXIA CCMS Connector Limitations
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/ixia-ccms/c360-a-ixia-ccms-connector-limitations.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-ixia-ccms-connector-limitations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ffbb500fd12be9b9876d15aff502c9c5906bdf9e1c6de8b77388fd936b08c92f
products:
  - Data 360
---
# IXIA CCMS Connector Limitations

Learn about the functional limitations of the IXIA CCMS connector. The solutions in this topic are unique to the IXIA CCMS connector. If your issue applies to other connectors, see [Data 360 Limitations and Guidelines](https://help.salesforce.com/s/articleView?language=en_US&id=data.c360_a_limits_and_guidelines.htm&type=5).

**Limitations**

- [General Data 360 Limitations](#general-data-360-limitations)
- [Supported Content Type](#supported-content-type)
- [Supported Connection Type](#supported-connection-type)
- [A Zip File Can’t Contain More Than 1000 Files](#a-zip-file-cant-contain-more-than-1000-files)

**Troubleshooting**

- [Clicking Test Connection in the Connection Setup Fails](#clicking-test-connection-in-the-connection-setup-fails)
- [New Data Fails to Ingest](#new-data-fails-to-ingest)
- [A Data Lake Object (DLO) and a Data Model Object (DMO) Exist, But the Search Index and Chunking Failed](#a-data-lake-object-dlo-and-a-data-model-object-dmo-exist-but-the-search-index-and-chunking-failed)

## Limitations

### General Data 360 Limitations

Learn about [Data 360's General Limitations](https://help.salesforce.com/s/articleView?language=en_US&id=data.c360_a_limits_and_guidelines.htm&type=5) for this specific connector.

### Supported Content Type

The IXIA CCMS connector requires an HTML5 compressed file in ZIP fomat as the output for transformations from IXIA CCMS. This connector doesn't support other output formats.

### Supported Connection Type

Secure File Transfer Protocol (SFTP) is the only supported connection type for the IXIA CCMS connector.

### A Zip File Can’t Contain More Than 1000 Files

A zip file can’t contain more than 1000 files.

## Troubleshooting

### Clicking Test Connection in the Connection Setup Fails

When you create a connection, Data 360 performs a validation test.

#### Issue

The test connection fails.

#### Solution

Verify that you created a valid Staging Area and that the [SSH Public Key](https://developer.salesforce.com/docs/data/data-cloud-int/c360-a-staging-area.md#prerequisite-generate-an-ssh-key-pair) is valid. If you didn't generate the key correctly for your operating system, regenerate it and update the key information in the Staging Area. See [Generate an SSH Key Pair](https://developer.salesforce.com/docs/data/data-cloud-int/c360-a-staging-area.md#prerequisite-generate-an-ssh-key-pair) for instructions.

### New Data Fails to Ingest

When content moves from IXIA CCMS to the SFTP Staging Area, the connector picks it up and ingests it into Data 360.

#### Issue

The sync fails or no new records appear on the **Data Stream** tab.

#### Solution

- Verify that IXIA CCMS uses the correct host name and username from the Staging Area.
- Confirm that the private key file configured in IXIA CCMS matches the [SSH Public Key](https://developer.salesforce.com/docs/data/data-cloud-int/c360-a-staging-area.md#prerequisite-generate-an-ssh-key-pair) added to the Staging Area.
- Review the [Limitations and Guidelines](https://help.salesforce.com/s/articleView?language=en_US&id=data.c360_a_limits_and_guidelines.htm&type=5) for information on connector limitations and troubleshooting.

### A Data Lake Object (DLO) and a Data Model Object (DMO) Exist, But the Search Index and Chunking Failed

When you create an IXIA CCMS connector, you can turn on search indexing.

#### Issue

Data 360 didn't create the Search Index or chunks.

#### Solution

Create or rebuild the Search Index.

1. From App Launcher, select **Data Cloud**.
2. Do one of these steps:
   - If you have a Search Index, open the **Search Index** tab and click the Search Index you created. Then click **Rebuild** from the dropdown menu on the right.
   - If you don’t have a Search Index, open the **Search Index** tab, click **New > Easy Setup**, and select the corresponding DMO.

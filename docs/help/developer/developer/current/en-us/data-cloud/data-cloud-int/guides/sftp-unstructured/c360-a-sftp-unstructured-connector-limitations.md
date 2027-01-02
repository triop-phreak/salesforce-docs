---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fa18fe6e173f5c5b1ef3745a7cb30b380dbeb63b38621f59ea186124cbe59b79
title: SFTP Unstructured Connector Limitations
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/sftp-unstructured/c360-a-sftp-unstructured-connector-limitations.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-sftp-unstructured-connector-limitations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 75c07089b99120b8525ac1266c42a8b4c0bce1284de495ea45bbd25470ff5ffb
products:
  - Data 360
---
# SFTP Unstructured Connector Limitations

Learn about the functional limitations of the SFTP Unstructured connector. The solutions in this topic are unique to the SFTP Unstructured connector. If your issue applies to other connectors, see [Data Cloud Limits and Guidelines](https://help.salesforce.com/s/articleView?language=en_US&id=data.c360_a_limits_and_guidelines.htm&type=5).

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

The SFTP Unstructured connector supports only HTML5 targets published from SFTP Unstructured. This connector doesn't support other target types.

### Supported Connection Type

Secure File Transfer Protocol (SFTP) is the only supported connection type for the SFTP Unstructured connector.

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

When content moves from SFTP Unstructured to the SFTP Staging Area, the connector picks it up and ingests it into Data 360.

#### Issue

The sync fails or no new records appear on the **Data Stream** tab.

#### Solution

- Verify that SFTP Unstructured uses the correct host name and username from the Staging Area.
- Confirm that the private key file configured in SFTP Unstructured matches the [SSH Public Key](https://developer.salesforce.com/docs/data/data-cloud-int/c360-a-staging-area.md#prerequisite-generate-an-ssh-key-pair) added to the Staging Area.
- Review the [Troubleshooting Guide](https://help.salesforce.com/s/articleView?language=en_US&id=data.c360_a_limits_and_guidelines.htm&type=5) for common errors and solutions.

### A Data Lake Object (DLO) and a Data Model Object (DMO) Exist, But the Search Index and Chunking Failed

When you create a SFTP Unstructured connector, you can turn on search indexing.

#### Issue

Data 360 didn't create the Search Index or chunks.

#### Solution

Create or rebuild the Search Index.

1. From App Launcher, select **Data Cloud**.
2. Do one of these steps:
   - If you have a Search Index, open the **Search Index** tab and click the Search Index you created. Then click **Rebuild** from the dropdown menu on the right.
   - If you don’t have a Search Index, open the **Search Index** tab, click **New > Easy Setup**, and select the corresponding DMO.
